// QR validation keeps basic generation readiness checks outside UI components.
export function hasQRValue(value: string) {
  return value.trim().length > 0;
}

export function isUrlLikeValue(value: string) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return false;
  }

  return /^(https?:\/\/|www\.)\S+\.\S+$/i.test(trimmedValue);
}
