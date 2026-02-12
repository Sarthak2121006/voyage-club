import { useSearchParams, Link } from "react-router-dom";
import { useState } from "react";
import { Building, Users, Star } from "lucide-react";
import { apartments, countries } from "@/data/siteData";
import aptLuxury from "@/assets/apartment-luxury.jpg";
import aptPremium from "@/assets/apartment-premium.jpg";
import aptClassic from "@/assets/apartment-classic.jpg";

const typeImage: Record<string, string> = {
  "7-star": aptLuxury,
  "5-star": aptPremium,
  "4-star": aptClassic,
};

const Apartments = () => {
  const [searchParams] = useSearchParams();
  const cityFilter = searchParams.get("city");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const allCities = countries.flatMap((c) => c.cities);
  const cityName = cityFilter ? allCities.find((c) => c.id === cityFilter)?.name : null;

  const filtered = apartments.filter((a) => {
    if (cityFilter && a.cityId !== cityFilter) return false;
    if (typeFilter !== "all" && a.type !== typeFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Building className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            {cityName ? (
              <>Apartments in <span className="text-primary">{cityName}</span></>
            ) : (
              <>Luxury <span className="text-primary">Apartments</span></>
            )}
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {["all", "7-star", "5-star", "4-star"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                typeFilter === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10"
              }`}
            >
              {t === "all" ? "All Types" : t === "7-star" ? "7★ Ultra Luxury" : t === "5-star" ? "5★ Premium" : "4★ Classic"}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No apartments found for the selected filters.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((apt) => {
              const city = allCities.find((c) => c.id === apt.cityId);
              return (
                <div key={apt.id} className="luxury-card group">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={typeImage[apt.type]}
                      alt={apt.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded">
                      {apt.typeLabel}
                    </div>
                    {!apt.available && (
                      <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                        <span className="text-destructive font-bold">Unavailable</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold mb-1">{apt.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{city?.name} — {apt.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="w-4 h-4" /> {apt.capacity} guests
                      </span>
                      <span className="flex items-center gap-1 text-primary font-semibold">
                        <Star className="w-4 h-4" /> {apt.pointsPerNight.toLocaleString()} pts/night
                      </span>
                    </div>
                    <Link
                      to={`/booking?apartment=${apt.id}`}
                      className="block mt-4 text-center py-2 border border-primary/30 text-primary rounded-md text-sm font-medium hover:bg-primary/10 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Apartments;
