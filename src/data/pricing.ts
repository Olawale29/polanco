/**
 * Illustrative demo prices, in Naira, used only to make the cart/checkout
 * demo functional end to end. These are NOT real listing prices — Polanco's
 * actual pricing and availability for every car is confirmed by their team
 * on request (see the note in vehicles.ts and VehicleDetails).
 */
const demoPrice: Record<string, number> = {
  "huracan-green": 450_000_000,
  "rr-cullinan": 550_000_000,
  "g63-matte-black": 180_000_000,
  gt3rs: 320_000_000,
  "lexus-lx700h": 150_000_000,
  "cla45-yellow": 65_000_000,
  "g-class-brabus-white": 220_000_000,
  "gle63s-coupe-black": 140_000_000,
  "e53-coupe-white": 95_000_000,
  "avatr-12": 75_000_000,
  "g63-black-red": 180_000_000,
  "audi-sq5": 85_000_000,
  "gle53-coupe-white": 110_000_000,
  "lc300-vxr": 120_000_000,
  "cla45-grey": 65_000_000,
  "gle53-coupe-black-red": 110_000_000,
  "g63-black": 180_000_000,
  "cla45-white": 65_000_000,
  "gle63s-coupe-black-ii": 140_000_000,
  gle350: 90_000_000,
  "lc300-vxr-twin-turbo": 120_000_000,
  "g63-black-ii": 180_000_000,
  "gle53-coupe-black": 110_000_000,
};

export function priceFor(vehicleId: string): number | null {
  return demoPrice[vehicleId] ?? null;
}
