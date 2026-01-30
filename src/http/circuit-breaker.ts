export type CircuitState = 'closed' | 'open' | 'half-open';

export type CircuitBreakerConfig = {
  enabled: boolean;
  failureThreshold: number;
  windowMs: number;
  cooldownMs: number;
};

export type CircuitBreakerSnapshot = {
  state: CircuitState;
  failures: number;
  lastFailureAt?: number;
  openedAt?: number;
};

type CircuitBreakerOptions = {
  now?: () => number;
};

export class CircuitBreaker {
  private state: CircuitState = 'closed';
  private failures = 0;
  private lastFailureAt?: number;
  private openedAt?: number;
  private readonly now: () => number;

  constructor(private readonly config: CircuitBreakerConfig, options: CircuitBreakerOptions = {}) {
    this.now = options.now ?? (() => Date.now());
  }

  allowRequest(): boolean {
    if (!this.config.enabled) return true;
    if (this.state === 'open') {
      const now = this.now();
      if (this.openedAt && now - this.openedAt >= this.config.cooldownMs) {
        this.state = 'half-open';
        return true;
      }
      return false;
    }
    return true;
  }

  recordSuccess() {
    if (!this.config.enabled) return;
    if (this.state !== 'closed') {
      this.state = 'closed';
      this.failures = 0;
      this.lastFailureAt = undefined;
      this.openedAt = undefined;
      return;
    }
    this.failures = 0;
    this.lastFailureAt = undefined;
  }

  recordFailure() {
    if (!this.config.enabled) return;
    const now = this.now();
    if (this.lastFailureAt && now - this.lastFailureAt > this.config.windowMs) {
      this.failures = 0;
    }
    this.lastFailureAt = now;
    this.failures += 1;

    if (this.state === 'half-open') {
      this.openCircuit();
      return;
    }

    if (this.failures >= this.config.failureThreshold) {
      this.openCircuit();
    }
  }

  getSnapshot(): CircuitBreakerSnapshot {
    return {
      state: this.state,
      failures: this.failures,
      lastFailureAt: this.lastFailureAt,
      openedAt: this.openedAt
    };
  }

  private openCircuit() {
    this.state = 'open';
    this.openedAt = this.now();
  }
}
