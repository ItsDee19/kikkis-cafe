// Shared geometry + colour constants for the cold-coffee hero.

export const GLASS_HEIGHT = 2.6;
export const GLASS_BOTTOM = -GLASS_HEIGHT / 2; // -1.3
export const GLASS_TOP = GLASS_HEIGHT / 2; //  1.3

// The liquid grows from just above the glass base up toward (not past) the rim.
export const LIQUID_MAX_HEIGHT = 2.45;
export const LIQUID_BOTTOM = GLASS_BOTTOM + 0.06; // -1.24

export const COLORS = {
  coffeeLight: "#c69b6d", // bottom of fill — milky
  coffeeRich: "#5c3317", // top of fill — strong coffee
  cream: "#f3e7cf",
  straw: "#c4722a",
  bg: "#1a1208",
} as const;
