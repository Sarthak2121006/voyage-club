import { useNavigate } from "react-router-dom";
import { Crown, Star, CalendarDays, MapPin } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { membershipPlans, apartments, countries } from "@/data/siteData";

const Dashboard = () => {
  const { currentMember, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn || !currentMember) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Please login to view your dashboard.</p>
          <button onClick={() => navigate("/login")} className="px-6 py-2 bg-primary text-primary-foreground rounded-md">
            Login
          </button>
        </div>
      </div>
    );
  }

  const plan = membershipPlans.find((p) => p.id === currentMember.membershipPlan);
  const allCities = countries.flatMap((c) => c.cities);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-heading text-3xl font-bold mb-8">
          Welcome, <span className="text-primary">{currentMember.fullName}</span>
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="luxury-card p-5">
            <Crown className="w-8 h-8 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Membership</p>
            <p className="text-xl font-bold capitalize">{plan?.name}</p>
          </div>
          <div className="luxury-card p-5">
            <Star className="w-8 h-8 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Points Balance</p>
            <p className="text-xl font-bold">{currentMember.points.toLocaleString()}</p>
          </div>
          <div className="luxury-card p-5">
            <CalendarDays className="w-8 h-8 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Total Bookings</p>
            <p className="text-xl font-bold">{currentMember.bookings.length}</p>
          </div>
          <div className="luxury-card p-5">
            <MapPin className="w-8 h-8 text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Member Since</p>
            <p className="text-xl font-bold">{currentMember.joinDate}</p>
          </div>
        </div>

        {/* Bookings */}
        <h2 className="font-heading text-2xl mb-4">Your Bookings</h2>
        {currentMember.bookings.length === 0 ? (
          <div className="luxury-card p-8 text-center">
            <p className="text-muted-foreground mb-4">No bookings yet.</p>
            <button onClick={() => navigate("/booking")} className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90">
              Book Now
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {currentMember.bookings.map((b) => {
              const apt = apartments.find((a) => a.id === b.apartmentId);
              const city = allCities.find((c) => c.id === apt?.cityId);
              return (
                <div key={b.id} className="luxury-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold">{apt?.name || "Unknown"}</h3>
                    <p className="text-sm text-muted-foreground">{city?.name} — {b.checkIn} to {b.checkOut}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-primary font-semibold">{b.pointsUsed.toLocaleString()} pts</span>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      b.status === "confirmed" ? "bg-green-900/30 text-green-400" :
                      b.status === "pending" ? "bg-yellow-900/30 text-yellow-400" :
                      "bg-red-900/30 text-red-400"
                    }`}>
                      {b.status}
                    </span>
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

export default Dashboard;
