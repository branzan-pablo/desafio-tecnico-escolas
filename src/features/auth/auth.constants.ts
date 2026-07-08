// The single account the demo backend accepts. Surfaced on the login screen so
// the app can be tried without a real directory service. Swapping in a real
// auth provider means deleting this and the matching check in the mock handler.
export const DEMO_CREDENTIALS = {
  email: 'secretaria@rede.gov.br',
  password: 'rede2026',
} as const;
