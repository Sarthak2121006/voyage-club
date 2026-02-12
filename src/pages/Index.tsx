import { Link } from "react-router-dom";
import { Crown, Globe, Star, Shield } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import aptLuxury from "@/assets/apartment-luxury.jpg";
import aptPremium from "@/assets/apartment-premium.jpg";
import aptClassic from "@/assets/apartment-classic.jpg";

const features = [
  { icon: Crown, title: "Exclusive Membership", desc: "Join an elite circle of global travelers" },
  { icon: Globe, title: "8 Countries, 40+ Cities", desc: "Luxury apartments worldwide" },
  { icon: Star, title: "7★ Ultra Luxury", desc: "The finest accommodations on earth" },
  { icon: Shield, title: "Points System", desc: "Flexible booking with earned points" },
];

const featured = [
  { img: aptLuxury, label: "7★ Ultra Luxury", city: "Dubai" },
  { img: aptPremium, label: "5★ Premium", city: "London" },
  { img: aptClassic, label: "4★ Classic", city: "Tokyo" },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroBanner} alt="Luxury resort" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay" />
        <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-up">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Crown className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-foreground">
            Mahendra <span className="text-primary">Club</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your gateway to ultra-luxury living across the world's most prestigious destinations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/membership"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              Become a Member
            </Link>
            <Link
              to="/countries"
              className="inline-flex items-center justify-center px-8 py-3 border border-primary/30 text-primary font-semibold rounded-md hover:bg-primary/10 transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl text-center mb-12">
            Why Choose <span className="text-primary">Mahendra Club</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="luxury-card p-6 text-center"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <f.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Apartments */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl text-center mb-4">
            Featured <span className="text-primary">Apartments</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Hand-picked luxury residences from our global portfolio
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((apt, i) => (
              <div key={i} className="luxury-card group cursor-pointer">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={apt.img}
                    alt={apt.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded">
                    {apt.label}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-lg">{apt.city}</h3>
                  <p className="text-sm text-muted-foreground">{apt.label} Apartment</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/apartments"
              className="inline-flex items-center px-6 py-3 border border-primary/30 text-primary rounded-md hover:bg-primary/10 transition-colors"
            >
              View All Apartments →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl mb-4">
            Ready for <span className="text-primary">Luxury</span>?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join Mahendra Club today and unlock access to the world's most exclusive residences.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
          >
            View Membership Plans
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
