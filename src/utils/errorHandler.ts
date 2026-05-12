type ErrorCallback = (error: Error, isFatal: boolean) => void;
const listeners: ErrorCallback[] = [];

export function setupGlobalErrorHandler() {
  const globalHandler = (global as any).ErrorUtils;
  if (!globalHandler) return;

  const previousHandler = globalHandler.getGlobalHandler();
  globalHandler.setGlobalHandler((error: Error, isFatal?: boolean) => {
    listeners.forEach(cb => {
      try { cb(error, !!isFatal); } catch (_) {}
    });
    if (isFatal && previousHandler) previousHandler(error, isFatal);
  });
}

export function addErrorListener(cb: ErrorCallback) {
  listeners.push(cb);
  return () => {
    const idx = listeners.indexOf(cb);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}

export function logError(error: unknown, context?: string) {
  const msg = error instanceof Error ? error.message : String(error);
  console.warn(`[Shifaa Error]${context ? ` (${context})` : ''}: ${msg}`);
  // TODO: Replace with Sentry.captureException(error) once Sentry is configured
}

export function safeAsync<T>(
  promise: Promise<T>,
  context?: string
): Promise<T | null> {
  return promise.catch(err => {
    logError(err, context);
    return null;
  });
}
