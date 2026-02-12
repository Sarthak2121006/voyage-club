import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { countries, apartments } from "@/data/siteData";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLoggedIn, currentMember, members, updateMembers } = useAuth();

  const preselectedApt = searchParams.get("apartment") || "";

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedApartment, setSelectedApartment] = useState(preselectedApt);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const country = countries.find((c) => c.id === selectedCountry);
  const cityApartments = selectedCity
    ? apartments.filter((a) => a.cityId === selectedCity && a.available)
    : [];

  const apt = apartments.find((a) => a.id === selectedApartment);

  const nights =
    checkIn && checkOut
      ? Math.max(0, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
      : 0;
  const totalPoints = apt ? nights * apt.pointsPerNight : 0;

  const handleBook = () => {
    if (!isLoggedIn || !currentMember) {
      toast.error("Please login to book.");
      navigate("/login");
      return;
    }
    if (!selectedApartment || !checkIn || !checkOut || nights <= 0) {
      toast.error("Please fill all booking details.");
      return;
    }
    if (currentMember.points < totalPoints) {
      toast.error("Insufficient points for this booking.");
      return;
    }

    const booking = {
      id: `b${Date.now()}`,
      memberId: currentMember.id,
      apartmentId: selectedApartment,
      checkIn,
      checkOut,
      status: "confirmed" as const,
      pointsUsed: totalPoints,
    };

    const updated = members.map((m) =>
      m.id === currentMember.id
        ? { ...m, points: m.points - totalPoints, bookings: [...m.bookings, booking] }
        : m
    );
    updateMembers(updated);
    toast.success("Booking confirmed! Points deducted.");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <CalendarDays className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-4xl font-bold mb-4">
            Book Your <span className="text-primary">Stay</span>
          </h1>
        </div>

        <div className="luxury-card p-6 md:p-8 space-y-6">
          {/* Country */}
          <div>
            <label className="block text-sm font-medium mb-2">Select Country</label>
            <select
              value={selectedCountry}
              onChange={(e) => { setSelectedCountry(e.target.value); setSelectedCity(""); setSelectedApartment(""); }}
              className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Choose a country</option>
              {countries.map((c) => (
                <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
              ))}
            </select>
          </div>

          {/* City */}
          {country && (
            <div className="animate-fade-in">
              <label className="block text-sm font-medium mb-2">Select City</label>
              <select
                value={selectedCity}
                onChange={(e) => { setSelectedCity(e.target.value); setSelectedApartment(""); }}
                className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Choose a city</option>
                {country.cities.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Apartment */}
          {selectedCity && (
            <div className="animate-fade-in">
              <label className="block text-sm font-medium mb-2">Select Apartment</label>
              {cityApartments.length === 0 ? (
                <p className="text-sm text-muted-foreground">No apartments available in this city.</p>
              ) : (
                <select
                  value={selectedApartment}
                  onChange={(e) => setSelectedApartment(e.target.value)}
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Choose an apartment</option>
                  {cityApartments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.typeLabel} — {a.pointsPerNight} pts/night)
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}

          {/* Dates */}
          {selectedApartment && (
            <div className="animate-fade-in grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          )}

          {/* Summary */}
          {apt && nights > 0 && (
            <div className="animate-fade-in bg-secondary rounded-md p-4">
              <h3 className="font-heading text-lg mb-2 text-primary">Booking Summary</h3>
              <p className="text-sm text-muted-foreground">{apt.name} — {nights} night{nights > 1 ? "s" : ""}</p>
              <p className="text-lg font-bold text-primary mt-1">{totalPoints.toLocaleString()} points</p>
            </div>
          )}

          <button
            onClick={handleBook}
            disabled={!selectedApartment || nights <= 0}
            className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default Booking;
