export interface Plan {
  id: string;
  name: string;
  basePrice: number;
  features: string[];
}

export interface Duration {
  years: number;
  discount: number;
}

export interface PlanState {
  selectedPlan: Plan | null;
  duration: number;
  isSubscription: boolean;
  billingInfo: {
    name: string;
    email: string;
  };
}
