'use strict';

const MashwarDemo = (() => {
  const challengeId = 'surur-demo-walk';

  function join(challenge, status) {
    if (challenge !== challengeId) return { ok: false, reason: 'invalid-challenge' };
    if (status === 'joined' || status === 'completed') {
      return { ok: false, reason: 'already-joined' };
    }
    return { ok: true, status: 'joined' };
  }

  function complete(challenge, status) {
    if (challenge !== challengeId) return { ok: false, reason: 'invalid-challenge' };
    if (status === 'completed') return { ok: false, reason: 'already-completed' };
    if (status !== 'joined') return { ok: false, reason: 'join-required' };
    return { ok: true, status: 'completed' };
  }

  return Object.freeze({ challengeId, join, complete });
})();

if (typeof module !== 'undefined') module.exports = MashwarDemo;
