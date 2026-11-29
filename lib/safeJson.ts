// Sichere Ausgabe fuer JSON-LD: "<" wird maskiert, damit kein Text die Script-Umgebung verlassen kann.
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
