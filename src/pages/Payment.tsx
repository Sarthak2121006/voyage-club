import { useState } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import { CreditCard, CheckCircle2 } from "lucide-react";
import { membershipPlans } from "@/data/siteData";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const paymentMethods = [
  { id: "credit", label: "Credit Card", icon: "💳" },
  { id: "debit", label: "Debit Card", icon: "💳" },
  { id: "upi", label: "UPI", icon: "📱" },
  { id: "bank", label: "Bank Transfer", icon: "🏦" },
];

const Payment = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { register } = useAuth();

  const planId = searchParams.get("plan") || "premium";
  const plan = membershipPlans.find((p) => p.id === planId) || membershipPlans[0];
  const formData = (location.state as any)?.formData;

  const [method, setMethod] = useState("");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    if (!method) {
      toast.error("Please select a payment method.");
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      // Register the member
      if (formData) {
        register({
          fullName: formData.fullName,
          age: parseInt(formData.age) || 0,
          gender: formData.gender,
          aadhaar: formData.aadhaar,
          pan: formData.pan,
          email: formData.email,
          contact: formData.contact,
          membershipPlan: planId,
        });
      }
      toast.success("Payment Successful – Membership Activated!");
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center animate-fade-up">
          <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
          <h1 className="font-heading text-3xl font-bold mb-4">Payment Successful!</h1>
          <p className="text-muted-foreground mb-2">Your <span className="text-primary">{plan.name}</span> membership has been activated.</p>
          <p className="text-muted-foreground mb-8">Amount: {plan.priceLabel}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <CreditCard className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold mb-2">Payment</h1>
          <p className="text-muted-foreground">
            {plan.name} Membership — <span className="text-primary font-semibold">{plan.priceLabel}</span>
          </p>
        </div>

        <div className="luxury-card p-6 md:p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Select Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.id}
                  onClick={() => setMethod(pm.id)}
                  className={`p-4 border rounded-md text-left transition-all ${
                    method === pm.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <span className="text-2xl">{pm.icon}</span>
                  <p className="text-sm font-medium mt-2">{pm.label}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-secondary rounded-md p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Membership</span>
              <span>{plan.name}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">{plan.priceLabel}</span>
            </div>
          </div>

          <button
            onClick={handlePay}
            disabled={processing}
            className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {processing ? "Processing..." : "Proceed to Pay"}
          </button>

          <p className="text-xs text-center text-muted-foreground">
            This is a dummy payment system for demonstration purposes only.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
