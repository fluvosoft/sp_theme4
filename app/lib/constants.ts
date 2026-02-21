/**
 * Theme and app constants – single source of truth for colors and config
 * Landing: only 3 colors – primary (red), neutral (cream), dark (text)
 */
export const THEME = {
  /* Order section (kept as-is) */
  pink: "#b8004d",
  pinkBright: "#e60066",
  pinkDark: "#9a0040",
  pinkDarker: "#7a0033",
  pinkLight: "#fce8f0",
  yellow: "#f5c542",
  /* Landing: 3 colors only */
  primary: "#b91c1c",
  neutral: "#fafaf9",
  dark: "#44403c",
  white: "#ffffff",
  black: "#1a1a1a",
} as const;

export const ORDER_FORM_ID = "order";

export const CTA_LABEL = "অর্ডার করতে চাই";

export const CONTACT_PHONE = "01xxxxxxxxx";

/** Order form: multiple products & shipping */
export type OrderProduct = { id: string; name: string; priceBdt: number };
export const ORDER_PRODUCTS: OrderProduct[] = [
  { id: "combo-sandesh", name: "ছানার কম্বো সন্দেশ (৫ আইটেম)", priceBdt: 599 },
  { id: "sandesh-1", name: "ক্লাসিক ছানার সন্দেশ", priceBdt: 120 },
  { id: "sandesh-2", name: "খেজুর সন্দেশ", priceBdt: 140 },
];
export const SHIPPING_INSIDE_DHAKA_BDT = 60;
export const SHIPPING_OUTSIDE_DHAKA_BDT = 90;
