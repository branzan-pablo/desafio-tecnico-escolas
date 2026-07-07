// Boots the mock API. Called once from the root layout while in development.
// Everything is imported dynamically so the polyfills run first and MSW is only
// pulled into the bundle when the mock is actually started.
export async function startMockApi(): Promise<void> {
  await import('./polyfills');

  const { initDatabase } = await import('./database');
  await initDatabase();

  const { server } = await import('./server');
  server.listen({ onUnhandledRequest: 'bypass' });
}
