"""Export the pinned Kokoro planner and Nano Edge v1 decoder for browser WASM."""
import hashlib
import importlib.util
import pathlib
import sys
import torch
import torch.nn.functional as F
from kokoro import KModel

torch.set_num_threads(1)
torch.set_num_interop_threads(1)
torch.manual_seed(0)
root, out = map(pathlib.Path, sys.argv[1:])
out = out/'models/nano-edge-tts-kokoro-v1/37b4935e4d1a986b149c3a299dbe9306e55cb2e5/export'
out.mkdir(parents=True, exist_ok=True)
base = root/'hexgrad/Kokoro-82M/f3ff3571791e39611d31c381e3a41a3af07b4987'
nano = root/'drmhse/nano-edge-tts/37b4935e4d1a986b149c3a299dbe9306e55cb2e5'
inputs = {
    base/'config.json': '5abb01e2403b072bf03d04fde160443e209d7a0dad49a423be15196b9b43c17f',
    base/'kokoro-v1_0.pth': '496dba118d1a58f5f3db2efc88dbdc216e0483fc89fe6e47ee1f2c53f18ad1e4',
    base/'voices/af_heart.pt': '0ab5709b8ffab19bfd849cd11d98f75b60af7733253ad0d67b12382a102cb4ff',
    nano/'config.json': '2b4076d7bf872be3aedaa0107c2fc89e09979839d41f509107099785aa5ca803',
    nano/'nano_edge_tts.py': '37e5d337fe372db7db1fa017fa05d700aaec1e1f047124bc6d598ec916eda9ec',
    nano/'nano-edge-tts.safetensors': '28b76f18284e31e170cafccd8ba5856d29ee50b0c13d545cf77adaa8ea313db2',
}
for file, expected in inputs.items():
    with file.open('rb') as stream:
        if hashlib.file_digest(stream, 'sha256').hexdigest() != expected:
            raise ValueError(f'Unexpected export input digest for {file.name}')

spec = importlib.util.spec_from_file_location('nano_edge_tts', nano/'nano_edge_tts.py')
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)

class Planner(torch.nn.Module):
    def __init__(self, model):
        super().__init__()
        self.bert = model.bert
        self.bert_encoder = model.bert_encoder
        self.predictor = model.predictor
        self.text_encoder = model.text_encoder

    def forward(self, ids, style, speed):
        mask = torch.zeros_like(ids, dtype=torch.bool)
        length = torch.sum(~mask, dim=1)
        encoded = self.bert_encoder(self.bert(ids, attention_mask=(~mask).int())).transpose(-1,-2)
        prosody_style = style[:,128:]
        text = self.predictor.text_encoder(encoded, prosody_style, length, mask)
        pred, _ = self.predictor.lstm(text)
        durations = torch.round(torch.sigmoid(self.predictor.duration_proj(pred)).sum(-1)/speed).clamp(min=1).long()
        positions = torch.arange(durations.sum(), device=ids.device)
        indexes = torch.sum((positions[:,None] >= durations.cumsum(1)).long(), dim=1)
        prosody = torch.index_select(text.transpose(-1,-2), 2, indexes)
        f0, n = self.predictor.F0Ntrain(prosody, prosody_style)
        enc = self.text_encoder(ids,length,mask)
        asr = torch.index_select(enc,2,indexes)
        return asr, f0, n, durations

def stft(self,x):
    x = F.pad(x[:, None], (self.n_fft//2,self.n_fft//2), mode='reflect')[:,0]
    start = torch.arange((x.shape[-1]-self.n_fft)//self.hop+1,device=x.device) * self.hop
    indexes = start[:,None] + torch.arange(self.n_fft, device=x.device)
    y = self.fwd @ x[:, indexes].transpose(1,2)
    return y[:,:self.bins], y[:,self.bins:]

def overlap_add(self, real, imag, length):
    frames = self.inv @ torch.cat([real,imag],dim=1)
    kernel = torch.eye(self.n_fft,device=real.device,dtype=real.dtype)[:,None,:]
    audio = F.conv_transpose1d(frames,kernel,stride=self.hop).squeeze(1)
    env = F.conv_transpose1d(self.win_sq.expand(1,-1,real.shape[-1]),kernel,stride=self.hop).squeeze(1)
    return (audio/env.clamp_min(1e-8))[:,self.n_fft//2:self.n_fft//2+length]

# Export-compatible input expansion. The browser supplies the original two noise signals.
class Renderer(torch.nn.Module):
    def __init__(self, decoder):
        super().__init__()
        self.decoder = decoder

    def forward(self, asr, f0, n, style, noise, jitter):
        decoder = self.decoder
        r = decoder.renderer
        feat = decoder.mapper(asr, f0, n, style)
        length, bins = f0.shape[-1]*300, r.stft.bins
        hr, hi = r.stft(release.pulse_train(f0))
        nr, ni = r.nstft(noise*0.1)
        frame_count = hr.shape[-1]
        logmag = 0.5 * torch.log(hr ** 2 + hi ** 2 + 1e-4) - release.math.log(r.h_scale)
        f = F.interpolate(f0[:, None], scale_factor=300, mode='linear', align_corners=False)[:,0]
        unvoiced = f <= 10
        cents = jitter * 300.0 / (jitter.pow(2).mean(1, keepdim=True).sqrt() + 1e-9)
        creak_f = r.creak * torch.pow(2.0, cents / 1200)
        phase = torch.cumsum(creak_f * unvoiced / 24000,1)
        theta = 2*release.math.pi*(phase-torch.floor(phase))
        creak = release._dirichlet(theta, torch.floor(12000 / creak_f).clamp(1,240)) * unvoiced * 0.1
        cr, ci = r.stft(creak)
        hr, hi = hr + cr, hi + ci
        x = torch.cat([F.interpolate(feat,size=frame_count,mode='nearest'),F.interpolate(release._prosody(f0,n),size=frame_count,mode='linear'),logmag/4],1)
        x = r.inp(x)
        for block in r.blocks:
            x = block(x,style)
        h = r.head(r.norm(x.transpose(1,2),style)).transpose(1,2)
        gh = torch.exp(h[:,:bins].clamp(max=8)-3)/r.h_scale
        gn = torch.exp(h[:,2*bins:].clamp(max=8)-3)/r.n_scale
        cos,sin=torch.cos(h[:,bins:2*bins]),torch.sin(h[:,bins:2*bins])
        hr,hi=hr*cos-hi*sin,hr*sin+hi*cos
        gain=gn.view(-1,r.sub,r.nstft.bins,frame_count).permute(0,2,3,1).reshape(-1,r.nstft.bins,frame_count*r.sub)
        gain=gain[...,r.sub//2:r.sub//2+nr.shape[-1]]
        return r.stft.inverse(gh*hr,gh*hi,length)+r.nstft.inverse(gain*nr,gain*ni,length)

def export(name, module, args, inputs, outputs, dynamic):
    print('Exporting',name,flush=True)
    with torch.inference_mode():
        torch.onnx.export(module.eval(),args,out/(name+'.onnx'), input_names=inputs,
                          output_names=outputs, dynamic_axes=dynamic, opset_version=18, dynamo=False)

release.STFT.forward = stft
release.STFT.inverse = overlap_add
model = KModel(repo_id='hexgrad/Kokoro-82M',config=str(base/'config.json'),model=str(base/'kokoro-v1_0.pth'),disable_complex=True)
style_table = torch.load(base/'voices/af_heart.pt',weights_only=True)
export('kokoro-planner',Planner(model),(torch.tensor([[0,50,51,64,0]]),style_table[2],torch.ones(1)),
           ['ids','style','speed'],['asr','f0','energy','durations'],
           {'ids':{1:'tokens'},'asr':{2:'frames'},'f0':{1:'frames'},'energy':{1:'frames'},'durations':{1:'tokens'}})
decoder=Renderer(release.load_decoder(str(nano)))
export('nano-edge-renderer',decoder,(torch.zeros(1,512,36),torch.ones(1,36)*140,torch.zeros(1,36),style_table[2][:,:128],torch.zeros(1,10800),torch.zeros(1,10800)),
       ['asr','f0','energy','style','noise','jitter'],['audio'],
       {'asr':{2:'frames'},'f0':{1:'frames'},'energy':{1:'frames'},'noise':{1:'samples'},'jitter':{1:'samples'},'audio':{1:'samples'}})
