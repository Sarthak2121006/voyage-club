import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { membershipPlans } from "@/data/siteData";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Register = () => {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get("plan") || "premium";
  const plan = membershipPlans.find((p) => p.id === planId) || membershipPlans[0];
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    aadhaar: "",
    pan: "",
    email: "",
    contact: "",
  });

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.contact) {
      toast.error("Please fill all required fields.");
      return;
    }
    // Go to payment first
    navigate(`/payment?plan=${planId}&name=${encodeURIComponent(form.fullName)}&email=${encodeURIComponent(form.email)}`, {
      state: { formData: form, planId },
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <UserPlus className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold mb-2">
            Membership <span className="text-primary">Registration</span>
          </h1>
          <p className="text-muted-foreground">
            Registering for <span className="text-primary font-semibold">{plan.name}</span> — {plan.priceLabel}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="luxury-card p-6 md:p-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name *</label>
              <input type="text" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} required
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Age</label>
              <input type="number" value={form.age} onChange={(e) => update("age", e.target.value)}
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select value={form.gender} onChange={(e) => update("gender", e.target.value)}
              className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Aadhaar Number</label>
              <input type="text" value={form.aadhaar} onChange={(e) => update("aadhaar", e.target.value)}
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">PAN Number</label>
              <input type="text" value={form.pan} onChange={(e) => update("pan", e.target.value)}
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email *</label>
              <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact Number *</label>
              <input type="tel" value={form.contact} onChange={(e) => update("contact", e.target.value)} required
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity mt-4">
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
