// Polyfills required for MSW to run under Hermes. They must be imported before
// the mock server is created.
import 'fast-text-encoding';
import 'react-native-url-polyfill/auto';

// MSW touches a few DOM event globals that Hermes does not ship. Provide minimal
// shims so the interceptor can initialize on device. Existing globals are left
// untouched.
const globalRef = globalThis as Record<string, unknown>;

class MinimalEvent {
  readonly type: string;

  constructor(type: string, init?: Record<string, unknown>) {
    this.type = type;
    if (init) Object.assign(this, init);
  }
}

for (const name of ['Event', 'EventTarget', 'MessageEvent', 'BroadcastChannel']) {
  if (typeof globalRef[name] === 'undefined') {
    globalRef[name] = MinimalEvent;
  }
}
