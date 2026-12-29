[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/cafor01/reverselines30/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/cafor01/reverselines30/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the lines of a file

## Approach

The program reads the input as a raw `Buffer` (never as a string) and treats
only byte `0x0A` (LF) as a line terminator. It scans the buffer with
`Buffer.indexOf` to record each line's start offset, then preallocates one
output buffer and copies the line spans from last to first, writing one LF
after each line. A trailing LF ends the last line instead of creating an
extra empty line; a missing trailing LF still counts the final partial line
and adds the output LF. An empty input produces an empty output file. Every
other byte, including CR, NUL, BOM, spaces, tabs, and non-ASCII characters,
is copied byte-for-byte. The whole answer is written once with
`fs.writeFileSync`, and nothing is printed to stdout.

The input filename is found as the sole `*.in` file in
`$MAKEFUN_INPUT_DIR` (default `/input`), and the answer is written to the
same stem with `.out` in `$MAKEFUN_OUTPUT_DIR` (default `/output`). The
output directory is created recursively when needed.

## How to run

Node.js 22 is required. No dependencies are installed.

```sh
MAKEFUN_INPUT_DIR=/path/to/input-dir \
MAKEFUN_OUTPUT_DIR=/path/to/output-dir \
node main.ts
```

The input directory must contain the single `<id>.in` file; the program
writes `<id>.out` into the output directory.
