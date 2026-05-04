// Small client-safe wrapper hook placeholder for persisted browser state.
export function useLocalStorage<T>(initialValue: T) {
  return [initialValue, () => undefined] as const;
}
