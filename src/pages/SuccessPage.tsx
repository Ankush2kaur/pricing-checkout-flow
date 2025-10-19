import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Home } from "lucide-react";
import { resetPlan } from "../store/planSlice";
import { calculatePricing } from "../utils/utils";
import type { RootState } from "../store/store";
import { useEffect } from "react";

export default function SuccessPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedPlan, duration, isSubscription, billingInfo } = useSelector(
    (state: RootState) => state.plan
  );
  useEffect(() => {
    if (!selectedPlan) {
      navigate("/pricing");
    }
  });

  const pricing = selectedPlan
    ? calculatePricing(selectedPlan, duration, isSubscription)
    : {
        basePrice: 0,
        durationDiscount: 0,
        subscriptionDiscount: 0,
        finalPrice: 0,
      };

  const handleBackToHome = () => {
    dispatch(resetPlan());
    navigate("/");
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Payment Successful!
            </h1>
            <p className="text-lg text-slate-600">
              Thank you for your purchase
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Order Details
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Order ID</span>
                <span className="font-mono font-semibold text-slate-900">
                  {selectedPlan?.id}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Plan</span>
                <span className="font-semibold text-slate-900">
                  {selectedPlan?.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Duration</span>
                <span className="font-semibold text-slate-900">
                  {duration} {duration === 1 ? "Year" : "Years"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Payment Type</span>
                <span className="font-semibold text-slate-900">
                  {isSubscription ? "Subscription" : "One-time"}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <span className="text-slate-600">Total Amount</span>
                <span className="text-2xl font-bold text-green-600">
                  ${pricing.finalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {billingInfo.name && (
            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Billing Information
              </h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Name</span>
                  <span className="font-semibold text-slate-900">
                    {billingInfo.name}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Email</span>
                  <span className="font-semibold text-slate-900">
                    {billingInfo.email}
                  </span>
                </div>
              </div>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleBackToHome}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
