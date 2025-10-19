import type { Plan, Duration } from "../types/types";
import { durations } from "../data/plans";

export interface PricingResult {
  basePrice: number;
  durationDiscount: number;
  subscriptionDiscount: number;
  finalPrice: number;
}

export const calculatePricing = (
  plan: Plan,
  durationYears: number,
  isSubscription: boolean
): PricingResult => {
  const durationData = durations.find((d) => d.years === durationYears) || {
    discount: 0,
  };

  const basePrice = plan?.basePrice * durationYears;
  const durationDiscount = basePrice * durationData?.discount;
  const priceAfterDurationDiscount = basePrice - durationDiscount;

  const subscriptionDiscount = isSubscription
    ? priceAfterDurationDiscount * 0.1
    : 0;
  const finalPrice = priceAfterDurationDiscount - subscriptionDiscount;

  return {
    basePrice,
    durationDiscount,
    subscriptionDiscount,
    finalPrice,
  };
};
