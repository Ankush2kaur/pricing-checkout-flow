import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setBillingInfo } from "../store/planSlice";
import { ArrowLeft, Check, CreditCard } from "lucide-react";
import type { RootState } from "../store/store";
import { calculatePricing } from "../utils/utils";
import { useFormik } from "formik";
import * as Yup from "yup";
import ConfirmationModal from "../components/ConfimartionModal";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedPlan, duration, isSubscription, billingInfo } = useSelector(
    (state: RootState) => state.plan
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!selectedPlan) {
      navigate("/pricing");
    }
  }, []);

  const pricing = selectedPlan
    ? calculatePricing(selectedPlan, duration, isSubscription)
    : {
        basePrice: 0,
        durationDiscount: 0,
        subscriptionDiscount: 0,
        finalPrice: 0,
      };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Formik
  const formik = useFormik({
    initialValues: {
      name: billingInfo?.name || "",
      email: billingInfo?.email || "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Full Name is required")
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name cannot exceed 50 characters"),
      email: Yup.string()
        .required("Email is required")
        .matches(emailRegex, "Invalid email address"),
    }),
    onSubmit: async (values) => {
      setIsModalOpen(true);
      dispatch(setBillingInfo(values));
    },
  });

  const handleConfirmPayment = () => {
    navigate("/success");
  };
  const handleCloseModal = () => {
    navigate("/cancel");
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/pricing")}
          className="flex items-center gap-2 px-2 py-2 rounded-md text-black font-normal transition-colors
             hover:bg-blue-600 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Pricing
        </button>
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Checkout</h1>
          <p className="text-slate-600">Complete your purchase</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Billing Information
              </h2>
              <form onSubmit={formik.handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="text-red-500 text-sm mt-1">
                      {formik.errors.name}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="text-red-500 text-sm mt-1">
                      {formik.errors.email}
                    </div>
                  )}
                </div>
                <div className="border-t border-slate-200">
                  <h2 className="text-xl font-bold text-slate-900 mb-4 mt-3">
                    Payment Method
                  </h2>
                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <CreditCard className="w-5 h-5" />
                      Pay with Credit Card
                    </button>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-900 transition-colors"
                    >
                      Pay with PayPal
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-4 mb-4">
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
              </div>

              <div className="border-t border-slate-200 pt-4 mb-4">
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Base Price</span>
                    <span className="text-slate-900">
                      ${pricing.basePrice.toFixed(2)}
                    </span>
                  </div>
                  {pricing.durationDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        Duration Discount (
                        {(
                          (pricing.durationDiscount / pricing.basePrice) *
                          100
                        ).toFixed(0)}
                        %)
                      </span>
                      <span className="text-green-600">
                        -${pricing.durationDiscount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {pricing.subscriptionDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">
                        Subscription Discount (10%)
                      </span>
                      <span className="text-green-600">
                        -${pricing.subscriptionDiscount.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-lg font-bold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-blue-600">
                    ${pricing.finalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mb-2">
                <h3 className="font-semibold text-slate-900 mb-2">
                  What's Included:
                </h3>
                <ul className="space-y-2">
                  {selectedPlan?.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ConfirmationModal
        isOpen={isModalOpen}
        title="Confirm Payment"
        message={`Do you want to proceed with payment of $${pricing.finalPrice.toFixed(
          2
        )}?`}
        onConfirm={handleConfirmPayment}
        onCancel={handleCloseModal}
        isLoading={false}
      />
    </div>
  );
};

export default CheckoutPage;
