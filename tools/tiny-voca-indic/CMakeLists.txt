cmake_minimum_required(VERSION 3.20)
project(benchmark_tiny_voca_indic LANGUAGES C CXX)
set(CMAKE_CXX_STANDARD 17)
add_subdirectory("${GGML_SOURCE}" ggml EXCLUDE_FROM_ALL)

add_executable(benchmark-indic bridge.cpp
    "${INDIC_SOURCE}/tts.cpp"
    "${INDIC_SOURCE}/synth.cpp"
    "${INDIC_SOURCE}/m22_frontend.cpp"
    "${INDIC_SOURCE}/unicode.cpp")
target_include_directories(benchmark-indic PRIVATE "${INDIC_SOURCE}")
target_link_libraries(benchmark-indic PRIVATE ggml)
set_target_properties(benchmark-indic PROPERTIES SUFFIX ".mjs")
target_link_options(benchmark-indic PRIVATE --no-entry
    -fwasm-exceptions -msimd128
    -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=web,worker
    -sALLOW_MEMORY_GROWTH=1 -sFORCE_FILESYSTEM=1
    "-sEXPORTED_RUNTIME_METHODS=ccall,FS,HEAPF32,UTF8ToString")
