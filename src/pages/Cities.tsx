import { useParams, Link } from "react-router-dom";
import { MapPin, ChevronRight } from "lucide-react";
import { countries, apartments } from "@/data/siteData";

const Cities = () => {
  const { countryId } = useParams();
  const country = countries.find((c) => c.id === countryId);

  if (!country) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-muted-foreground">Country not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <Link to="/countries" className="text-primary text-sm mb-6 inline-flex items-center gap-1 hover:underline">
          ← Back to Countries
        </Link>
        <div className="text-center mb-16">
          <span className="text-6xl mb-4 block">{country.flag}</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Cities in <span className="text-primary">{country.name}</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {country.cities.map((city) => {
            const aptCount = apartments.filter((a) => a.cityId === city.id).length;
            return (
              <Link
                key={city.id}
                to={`/apartments?city=${city.id}`}
                className="luxury-card p-6 group"
              >
                <MapPin className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-heading text-xl font-bold mb-1">{city.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {aptCount} {aptCount === 1 ? "apartment" : "apartments"} available
                </p>
                <span className="flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
                  View Apartments <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Cities;
