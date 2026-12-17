export async function register() {
  // The news collector needs Node.js (timers, the file system) and a server that stays up.
  if (process.env.NEXT_RUNTIME === 'nodejs' && process.env.NODE_ENV === 'production') {
    const { startCollector } = await import('./lib/current-affairs/collector');
    startCollector();
  }
}
