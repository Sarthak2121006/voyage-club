import { Link } from "react-router-dom";
import { Check, Crown } from "lucide-react";
import { membershipPlans } from "@/data/siteData";

const Membership = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Membership <span className="text-primary">Plans</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose the plan that suits your lifestyle and unlock luxury stays worldwide.
          </p>
        </div>

        <div className="flex justify-center">
          {membershipPlans.map((plan) => (
            <div
              key={plan.id}
              className="luxury-card relative p-8 flex flex-col max-w-md w-full border-primary/40 shadow-[0_0_40px_rgba(212,175,55,0.15)]"
            >
              <div className={`w-full h-2 rounded-full bg-gradient-to-r ${plan.color} mb-6`} />
              <h2 className="font-heading text-2xl font-bold mb-2">{plan.name}</h2>
              <p className="text-3xl font-bold text-primary mb-1">{plan.priceLabel}</p>
              <p className="text-xs text-muted-foreground mb-6">One-time membership fee</p>

              <ul className="space-y-3 flex-1 mb-8">
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{plan.pointsPerYear.toLocaleString()} points per year</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{plan.stayDuration}</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{plan.apartmentAccess} access</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>24/7 Concierge service</span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>Global access in 8 countries</span>
                </li>
              </ul>

              <Link
                to={`/register?plan=${plan.id}`}
                className="text-center py-3 rounded-md font-semibold transition-opacity hover:opacity-90 bg-primary text-primary-foreground"
              >
                Become a Member
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Membership;
