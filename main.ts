

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
  const file = '/input/'+ readdirSync( '/input');
writeFileSync(file.replace(/in/g, 'out'), readFileSync(file, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (a, b) => a.length + b))