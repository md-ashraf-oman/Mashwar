'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { challengeId, join, complete } = require('../prototype/domain.js');

test('joins once and rejects joining again even after completion', () => {
  const joined = join(challengeId, null);
  assert.deepEqual(joined, { ok: true, status: 'joined' });
  assert.deepEqual(join(challengeId, joined.status), { ok: false, reason: 'already-joined' });
  const completed = complete(challengeId, joined.status);
  assert.deepEqual(join(challengeId, completed.status), { ok: false, reason: 'already-joined' });
});

test('rejects completion before joining', () => {
  assert.deepEqual(complete(challengeId, null), { ok: false, reason: 'join-required' });
});

test('records one completion and rejects repeated completion', () => {
  const joined = join(challengeId, null);
  const completed = complete(challengeId, joined.status);
  assert.deepEqual(completed, { ok: true, status: 'completed' });
  assert.deepEqual(complete(challengeId, completed.status), { ok: false, reason: 'already-completed' });
});

test('rejects invalid challenge IDs in both actions', () => {
  for (const invalidId of ['unknown', '', undefined, null, 1]) {
    assert.deepEqual(join(invalidId, null), { ok: false, reason: 'invalid-challenge' });
    assert.deepEqual(complete(invalidId, 'joined'), { ok: false, reason: 'invalid-challenge' });
  }
});
