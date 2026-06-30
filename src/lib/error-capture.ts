// Capture la dernière erreur pour la réafficher dans une page d'erreur SSR
let lastCapturedError: Error | null = null;

export function captureError(error: Error): void {
  lastCapturedError = error;
}

export function consumeLastCapturedError(): Error | null {
  const e = lastCapturedError;
  lastCapturedError = null;
  return e;
}