/** Shared motion tokens so every animation on the site speaks the same language. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_QUINT: [number, number, number, number] = [0.76, 0, 0.24, 1];
export const EASE_SOFT: [number, number, number, number] = [0.33, 1, 0.68, 1];

export const VIEWPORT = { once: true, amount: 0.2 } as const;
export const VIEWPORT_EARLY = { once: true, amount: 0.1 } as const;
