type ClassValue = string | number | false | null | undefined

/** Minimal className combinator (no external deps). */
export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(' ')
}
