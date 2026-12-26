# Whitespace Squeezer v4

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hioraeriska/whitespace-squeezer-3c06-v4/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hioraeriska/whitespace-squeezer-3c06-v4/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Fast Node 22 whitespace normalizer entry: run-based in-place byte
loops with a single state variable, no lookup tables and no extra
allocation. Reads the single file in the input directory, collapses
every run of spaces/tabs to one space, trims each line, keeps the LF
structure byte-for-byte, and writes the result to the output
directory.
