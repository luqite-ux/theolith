export type Locale = "en" | "zh"
export type Localized<T = string> = { en: T; zh?: T }

export const locale: Locale = "en"

export function t<T = string>(value: Localized<T>, current: Locale = locale): T {
  return value[current] ?? value.en
}

export const L = <T = string>(en: T, zh?: T): Localized<T> => ({ en, zh })
