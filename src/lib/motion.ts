// One motion signature for the whole site, so every animation feels related.
// EASE_WIPE: slow-in, slow-out. Used for big reveals, wipes and slides.
// EASE_OUT: fast start, soft landing. Used for fades and small movements.
export const EASE_WIPE = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
