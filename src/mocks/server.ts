import { setupServer } from 'msw/native';

import { handlers } from './handlers';

// The mock server intercepts the app's own fetch calls. We import setupServer
// from 'msw/native' (not 'msw/node', which pulls in Node internals that break
// the React Native bundle).
export const server = setupServer(...handlers);
