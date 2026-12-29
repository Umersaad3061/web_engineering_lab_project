import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle2, Info, Loader2, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { defaultPlans } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const BuyCredit = () => {
  const {
    user,
    backendUrl,
    loadCreditsData,
    setShowLogin,
    authHeaders,
    transactions,
    demoPayments: contextDemoPayments,
  } = useContext(AppContext);

  const [plans, setPlans] = useState(defaultPlans);
  const [demoMode, setDemoMode] = useState(contextDemoPayments);
  const [processingPlan, setProcessingPlan] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/user/plans`);
        if (data.success && Array.isArray(data.plans) && data.plans.length > 0) {
          setPlans(
            data.plans.map((plan) => ({
              ...plan,
              popular: plan.id === "Advanced",
            }))
          );
          setDemoMode(Boolean(data.demoPayments));
        }
      } catch {
        // Keep local fallback plan definitions
      }
    };
    fetchPlans();
  }, [backendUrl]);

  const verifyPaymentOnServer = async (payload) => {
    const { data } = await axios.post(
      `${backendUrl}/api/user/verify-razor`,
      payload,
      { headers: authHeaders() }
    );

    if (data.success) {
      await loadCreditsData();
      toast.success(data.message || "Credits added successfully!");
      navigate("/result");
    } else {
      toast.error(data.message || "Payment verification failed.");
    }
  };

  const openRazorpayCheckout = (order, transactionId) => {
    const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;

    if (!window.Razorpay || !keyId) {
      toast.error(
        "Razorpay checkout script or VITE_RAZORPAY_KEY_ID is missing."
      );
      return;
    }

    const options = {
      key: keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Imagify",
      description: "Credits Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          await verifyPaymentOnServer({
            ...response,
            transactionId,
          });
        } catch (error) {
          toast.error(
            error.response?.data?.message || "Payment verification failed."
          );
        }
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      theme: {
        color: "#0f172a",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const paymentHandler = async (planId) => {
    if (!user) {
      setShowLogin(true);
      return;
    }

    setProcessingPlan(planId);
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/pay-razor`,
        { planId },
        { headers: authHeaders() }
      );

      if (!data.success) {
        toast.error(data.message || "Unable to initiate payment.");
        return;
      }

      if (data.demoMode) {
        const confirmed = window.confirm(
          `Demo Payment Mode\n\nNo Razorpay keys are configured on the server.\nSimulate completing payment for the ${planId} plan?`
        );
        if (confirmed) {
          await verifyPaymentOnServer({
            transactionId: data.transactionId,
            razorpay_order_id: data.order.id,
            razorpay_payment_id: `demo_pay_${Date.now()}`,
          });
        } else {
          toast.info("Demo checkout cancelled.");
        }
      } else {
        openRazorpayCheckout(data.order, data.transactionId);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Payment initialization failed."
      );
    } finally {
      setProcessingPlan("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 40 }}
      transition={{ duration: 0.6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="min-h-[80vh] text-center pt-12 pb-16"
    >
      <span className="inline-block border border-slate-300 bg-white/80 px-8 py-1.5 rounded-full text-sm font-medium text-slate-700 mb-5">
        Our Plans
      </span>
      <h1 className="text-center text-3xl sm:text-4xl font-semibold text-slate-900 mb-3">
        Choose the plan that fits you
      </h1>
      <p className="text-slate-500 max-w-lg mx-auto mb-8 text-sm sm:text-base">
        Every image generation uses 1 credit. New accounts include 5 free
        credits to get started immediately.
      </p>

      {(demoMode || contextDemoPayments) && (
        <div className="max-w-xl mx-auto mb-10 flex items-center gap-2.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm px-4 py-3 rounded-xl text-left">
          <Info className="w-4 h-4 shrink-0" />
          <span>
            <strong>Demo checkout mode active:</strong> Razorpay keys are not
            set in <code>server/.env</code>, so plan purchases will simulate a
            verified test transaction.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
        {plans.map((item) => (
          <div
            key={item.id}
            className={`relative bg-white/90 drop-shadow-sm rounded-2xl py-10 px-8 text-slate-700 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              item.popular
                ? "border-blue-500 ring-1 ring-blue-500/20"
                : "border-slate-200"
            }`}
          >
            {item.popular && (
              <span className="absolute -top-3 right-6 bg-blue-600 text-white text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full shadow">
                Most Popular
              </span>
            )}

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-white" />
            </div>

            <p className="text-lg font-semibold text-slate-900">{item.id}</p>
            <p className="text-sm text-slate-500 mt-1 min-h-[40px]">
              {item.description}
            </p>

            <p className="mt-6">
              <span className="text-4xl font-semibold text-slate-900">
                ${item.price}
              </span>
              <span className="text-sm text-slate-500">
                {" "}
                / {item.credits.toLocaleString()} credits
              </span>
            </p>

            <ul className="mt-6 space-y-2 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Instant credit activation
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                All style presets included
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Saved generation history
              </li>
            </ul>

            <button
              onClick={() => paymentHandler(item.id)}
              disabled={processingPlan === item.id}
              className={`w-full mt-8 text-sm font-medium rounded-full py-2.5 flex items-center justify-center gap-2 transition-colors ${
                item.popular
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-zinc-900 hover:bg-zinc-800 text-white"
              } disabled:opacity-60`}
            >
              {processingPlan === item.id && (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
              {user ? "Purchase Credits" : "Get Started"}
            </button>
          </div>
        ))}
      </div>

      {/* Transaction History */}
      {user && transactions.length > 0 && (
        <div className="max-w-4xl mx-auto mt-16 text-left">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Recent Transactions
          </h2>
          <div className="bg-white/90 rounded-2xl border border-slate-200 overflow-hidden shadow-sm overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="py-3 px-4 text-left">Plan</th>
                  <th className="py-3 px-4 text-left">Credits</th>
                  <th className="py-3 px-4 text-left">Amount</th>
                  <th className="py-3 px-4 text-left">Provider</th>
                  <th className="py-3 px-4 text-left">Status</th>
                  <th className="py-3 px-4 text-left">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((tx) => (
                  <tr key={tx._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {tx.plan}
                    </td>
                    <td className="py-3 px-4">+{tx.credits}</td>
                    <td className="py-3 px-4">${tx.amount}</td>
                    <td className="py-3 px-4 capitalize text-slate-500">
                      {tx.provider}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${
                          tx.payment
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {tx.payment ? "Completed" : "Pending"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default BuyCredit;
