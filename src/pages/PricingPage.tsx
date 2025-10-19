import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { plans, durations } from "../data/plans";
import {
  setDuration,
  setIsSubscription,
  setSelectedPlan,
} from "../store/planSlice";
import { Check } from "lucide-react";
import Dropdown from "../components/Dropdown";
import { calculatePricing } from "../utils/utils";
import type { RootState } from "../store/store";

export default function PricingPage() {
  const {
    selectedPlan,
    duration: reduxDuration,
    isSubscription: reduxSubscription,
  } = useSelector((state: RootState) => state.plan);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    selectedPlan?.id ?? ""
  );
  const [selectedDuration, setSelectedDuration] = useState<number>(
    reduxDuration ?? 1
  );
  const [isSubscription, setIsSubscriptionState] = useState<boolean>(
    reduxSubscription ?? true
  );

  const handleProceedToCheckout = () => {
    const plan = plans.find((p) => p.id === selectedPlanId);
    if (!plan) return;
    dispatch(setSelectedPlan(plan));
    dispatch(setDuration(selectedDuration));
    dispatch(setIsSubscription(isSubscription));
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-8 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-slate-600">
            Select the perfect plan for your needs
          </p>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-slate-700">
              Duration:
            </label>
            <Dropdown
              selectedValue={selectedDuration}
              setSelectedValue={setSelectedDuration}
              options={durations.map((d) => ({
                value: d.years,
                label: `${d.years} ${d.years === 1 ? "Year" : "Years"}`,
                extraLabel:
                  d.discount > 0 ? `(${d.discount * 100}% off)` : undefined,
              }))}
            />
          </div>

          <div className="flex items-center gap-3 bg-white px-6 py-2 rounded-lg border border-slate-300">
            <span
              className={`text-sm font-medium ${
                !isSubscription ? "text-slate-900" : "text-slate-500"
              }`}
            >
              One-time
            </span>
            <button
              onClick={() => setIsSubscriptionState(!isSubscription)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                isSubscription ? "bg-blue-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  isSubscription ? "translate-x-7" : ""
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                isSubscription ? "text-slate-900" : "text-slate-500"
              }`}
            >
              Subscription <span className="text-green-600">(10% off)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => {
            const pricing = calculatePricing(
              plan,
              selectedDuration,
              isSubscription
            );
            const isSelected = selectedPlanId === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-lg shadow-md p-6 cursor-pointer transition-transform duration-200
                     hover:shadow-lg hover:scale-105
                   ${isSelected ? "ring-2 ring-blue-500" : ""}
                   flex flex-col justify-between h-full`}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                {isSelected && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Selected
                  </div>
                )}

                <div>
                  {/* Plan Name */}
                  <h3 className="text-xl font-semibold text-slate-900 mb-4 text-center">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-4 text-center">
                    <span className="text-3xl font-bold text-slate-900">
                      ${pricing.finalPrice.toFixed(0)}
                    </span>
                    <span className="text-slate-600 ml-1">
                      / {selectedDuration}{" "}
                      {selectedDuration === 1 ? "year" : "years"}
                    </span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-slate-700"
                      >
                        <Check className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center mt-4">
                  <button
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`px-5 py-2 rounded-md font-medium text-sm transition-colors duration-200
                    ${
                      isSelected
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-slate-300 text-slate-500 hover:bg-blue-600 hover:text-white"
                    }`}
                  >
                    Select Plan
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleProceedToCheckout}
            disabled={!selectedPlanId}
            className={`px-5 py-3 rounded-lg font-semibold text-sm transition-all ${
              selectedPlanId
                ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl"
                : "bg-slate-300 text-slate-500 cursor-not-allowed"
            }`}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
