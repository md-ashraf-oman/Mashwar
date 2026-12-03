'use strict';
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const mobile = path.join(root, 'apps', 'mobile');
const steps = [
  { cwd: root, args: ['scripts/check-repository.cjs'] },
  { cwd: root, args: ['--experimental-test-coverage', '--test-coverage-include=prototype/domain.js', '--test-coverage-lines=80', '--test', 'tests/prototype.test.js'] },
  { cwd: mobile, args: ['node_modules/eslint/bin/eslint.js', '.', '--max-warnings=0'] },
  { cwd: mobile, args: ['node_modules/typescript/bin/tsc', '--noEmit'] },
];
for (const step of steps) {
  const result = spawnSync(process.execPath, step.args, { cwd: step.cwd, stdio: 'inherit' });
  if (result.error || result.status !== 0) process.exit(result.status || 1);
}
console.log('PASS: repository, domain coverage, mobile lint and mobile TypeScript.');
