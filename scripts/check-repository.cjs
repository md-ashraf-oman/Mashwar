'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
let checked = 0;
for (const folder of ['prototype', 'tests', 'scripts']) {
  for (const name of fs.readdirSync(path.join(root, folder))) {
    const file = path.join(root, folder, name);
    if (!fs.statSync(file).isFile()) continue;
    const text = fs.readFileSync(file, 'utf8');
    if (/\.(?:js|cjs)$/.test(name)) {
      const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
      if (result.status !== 0) throw Error(result.stderr || 'Syntax check failed');
    }
    if (name.endsWith('.html')) {
      for (const match of text.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
        if (match[1].trim()) new vm.Script(match[1], { filename: name });
      }
    }
    if (/[\t ]+\r?$/m.test(text)) throw Error('Trailing whitespace in ' + name);
    checked++;
  }
}
console.log('PASS: syntax, inline script parsing, and whitespace; ' + checked + ' source files.');
