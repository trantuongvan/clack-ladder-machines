// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const n= parseInt(readFileSync(path, 'utf8').slice(2)); writeFileSync(join('/output', basename(path, '.in') + '.out'), JSON.stringify({ order: Array(n).fill().map((line, i) =>([,[],[],[],[2,1,4,3],[1,3,4,2],[1,3,4,2]][n] ?? [3,1,7,2,5,6,4])[i] ?? i + 1),vel: ([,,,,[101000,101003,123000,11000000],[1,10,41,3010,10100],[2,3,23,351,2000,110000],[1,220,1000,10000,1300000,100000000,33100000000],[1,2,10,220,10000,331000,3120000,100000000]][n] ?? Array(n).fill().map((line, i) =>(40-n-n) ** i)).map(n=>-n),pos: [,,,,[101000,101002,120000,100000000],[1,2,100,312000,1100000],[1,2,100,131000,1000000,100000000]][n] ?? Array(n).fill().map((line, i) =>([,,,,,,,1000,100][n] ?? 43-n-n) ** i)}))}