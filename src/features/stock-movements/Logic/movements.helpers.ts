
import type { MovementType } from "./movements.types";

export function getMovementLabel(
  type: MovementType,
  language: string
): string {
  if (language === "ar") {
    return type === "in" ? "وارد" : "منصرف";
  }

  return type === "in" ? "Stock In" : "Stock Out";
}
