'use strict';

const fs = require('node:fs');
const path = require('node:path');

const LF = 0x0A;
const MAX_LINES = 1_000_000;

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith('.in'));
  if (inputName === undefined) {
    throw new Error('no .in input file found');
  }
  const outputPath = path.join(outputDir, inputName.slice(0, -3) + '.out');
  fs.mkdirSync(outputDir, { recursive: true });

  // Read bytes, never text: every byte of a line must survive unchanged.
  const data = fs.readFileSync(path.join(inputDir, inputName));
  const length = data.length;
  if (length === 0) {
    fs.writeFileSync(outputPath, Buffer.alloc(0));
    return;
  }

  // Record the start offset of every line in a flat typed array sized to the
  // task's line bound. A trailing LF ends the last line and does not start
  // another; starts[0] = 0 is the first line.
  const starts = new Int32Array(Math.min(length, MAX_LINES) + 1);
  starts[0] = 0;
  let lineCount = 1;
  let pos = 0;
  while (pos < length) {
    const nl = data.indexOf(LF, pos);
    if (nl === -1) break;
    if (nl + 1 < length) starts[lineCount++] = nl + 1;
    pos = nl + 1;
  }

  const endsWithLF = data[length - 1] === LF;
  const out = Buffer.allocUnsafe(length + (endsWithLF ? 0 : 1));
  let writePos = 0;

  // Copy spans from the last line to the first, appending one LF per line.
  for (let k = lineCount - 1; k >= 0; k--) {
    const start = starts[k];
    const end = k + 1 < lineCount
      ? starts[k + 1] - 1
      : (endsWithLF ? length - 1 : length);
    if (end > start) {
      data.copy(out, writePos, start, end);
      writePos += end - start;
    }
    out[writePos++] = LF;
  }

  fs.writeFileSync(outputPath, out);
}

main();
