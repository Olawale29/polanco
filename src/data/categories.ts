import type { Category, CategoryId } from "@/types/vehicle";
import { vehicles } from "./vehicles";

const allCategories: Category[] = [
  { id: "supercar", label: "Supercars", blurb: "Mid-engine and track-bred" },
  { id: "suv", label: "SUVs", blurb: "Presence, height and room" },
  { id: "coupe-suv", label: "Coupé SUVs", blurb: "The sloping roofline" },
  { id: "saloon-coupe", label: "Saloons & Coupés", blurb: "Low, quick, everyday" },
];

/** Only categories that contain at least one vehicle are shown. */
export const categories: Category[] = allCategories.filter((c) =>
  vehicles.some((v) => v.category === c.id),
);

export function categoryLabel(id: CategoryId): string {
  return allCategories.find((c) => c.id === id)?.label ?? id;
}
