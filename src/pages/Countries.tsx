import { Link } from "react-router-dom";
import { Globe, ChevronRight } from "lucide-react";
import { countries } from "@/data/siteData";

const Countries = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Explore <span className="text-primary">Countries</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select a country to discover luxury apartments in its top cities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country) => (
            <Link
              key={country.id}
              to={`/countries/${country.id}`}
              className="luxury-card p-6 flex flex-col items-center text-center group"
            >
              <span className="text-5xl mb-4">{country.flag}</span>
              <h3 className="font-heading text-xl font-bold mb-2">{country.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {country.cities.length} {country.cities.length === 1 ? "city" : "cities"}
              </p>
              <span className="flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
                View Cities <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Countries;
