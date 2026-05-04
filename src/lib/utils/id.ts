export function createId(prefix = "qr") {
  return `${prefix}_${Date.now().toString(36)}`;
}
