import test from 'node:test';
import assert from 'node:assert/strict';

import { CircuitBreaker } from '../src/http/circuit-breaker.js';

test('circuit breaker opens after threshold and blocks', () => {
  let now = 1_000;
  const breaker = new CircuitBreaker(
    { enabled: true, failureThreshold: 2, windowMs: 10_000, cooldownMs: 50 },
    { now: () => now }
  );

  assert.equal(breaker.allowRequest(), true);
  breaker.recordFailure();
  assert.equal(breaker.allowRequest(), true);
  breaker.recordFailure();
  assert.equal(breaker.allowRequest(), false);
});

test('circuit breaker half-open then closes on success', () => {
  let now = 1_000;
  const breaker = new CircuitBreaker(
    { enabled: true, failureThreshold: 1, windowMs: 10_000, cooldownMs: 50 },
    { now: () => now }
  );

  breaker.recordFailure();
  assert.equal(breaker.allowRequest(), false);
  now += 50;
  assert.equal(breaker.allowRequest(), true);
  breaker.recordSuccess();
  assert.equal(breaker.allowRequest(), true);
});
