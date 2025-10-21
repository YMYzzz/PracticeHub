export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // @ts-ignore
    return crypto.randomUUID();
  }
  // Fallback
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
