import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Users, Star, Building, CalendarDays, Trash2, Plus, Minus } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { apartments, membershipPlans, countries } from "@/data/siteData";
import { toast } from "sonner";

type Tab = "members" | "points" | "apartments" | "bookings";

const Admin = () => {
  const { isAdmin, members, updateMembers } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("members");
  const [pointsInput, setPointsInput] = useState<Record<string, string>>({});

  if (!isAdmin) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Admin access required.</p>
          <button onClick={() => navigate("/login")} className="px-6 py-2 bg-primary text-primary-foreground rounded-md">
            Login as Admin
          </button>
        </div>
      </div>
    );
  }

  const allCities = countries.flatMap((c) => c.cities);

  const deleteMember = (id: string) => {
    updateMembers(members.filter((m) => m.id !== id));
    toast.success("Member deleted.");
  };

  const addPoints = (id: string) => {
    const pts = parseInt(pointsInput[id] || "0");
    if (pts <= 0) return;
    updateMembers(members.map((m) => m.id === id ? { ...m, points: m.points + pts } : m));
    setPointsInput((p) => ({ ...p, [id]: "" }));
    toast.success(`Added ${pts} points.`);
  };

  const deductPoints = (id: string) => {
    const pts = parseInt(pointsInput[id] || "0");
    if (pts <= 0) return;
    updateMembers(members.map((m) => m.id === id ? { ...m, points: Math.max(0, m.points - pts) } : m));
    setPointsInput((p) => ({ ...p, [id]: "" }));
    toast.success(`Deducted ${pts} points.`);
  };

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: "members", label: "Members", icon: Users },
    { id: "points", label: "Points", icon: Star },
    { id: "apartments", label: "Apartments", icon: Building },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <h1 className="font-heading text-3xl font-bold">Admin Dashboard</h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === t.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-primary/10"
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Members */}
        {tab === "members" && (
          <div className="space-y-4">
            {members.length === 0 ? (
              <p className="text-muted-foreground">No members yet.</p>
            ) : (
              members.map((m) => {
                const plan = membershipPlans.find((p) => p.id === m.membershipPlan);
                return (
                  <div key={m.id} className="luxury-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-heading font-bold">{m.fullName}</h3>
                      <p className="text-sm text-muted-foreground">{m.email} — {plan?.name} — {m.points.toLocaleString()} pts</p>
                    </div>
                    <button onClick={() => deleteMember(m.id)} className="text-destructive hover:opacity-70 transition-opacity">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Points */}
        {tab === "points" && (
          <div className="space-y-4">
            {members.map((m) => (
              <div key={m.id} className="luxury-card p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold">{m.fullName}</h3>
                    <p className="text-sm text-muted-foreground">Balance: <span className="text-primary font-semibold">{m.points.toLocaleString()} pts</span></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Points"
                      value={pointsInput[m.id] || ""}
                      onChange={(e) => setPointsInput((p) => ({ ...p, [m.id]: e.target.value }))}
                      className="w-24 bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button onClick={() => addPoints(m.id)} className="p-2 bg-green-900/30 text-green-400 rounded-md hover:opacity-80">
                      <Plus className="w-4 h-4" />
                    </button>
                    <button onClick={() => deductPoints(m.id)} className="p-2 bg-red-900/30 text-red-400 rounded-md hover:opacity-80">
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Apartments */}
        {tab === "apartments" && (
          <div className="space-y-4">
            {apartments.map((apt) => {
              const city = allCities.find((c) => c.id === apt.cityId);
              return (
                <div key={apt.id} className="luxury-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading font-bold">{apt.name}</h3>
                    <p className="text-sm text-muted-foreground">{city?.name} — {apt.typeLabel} — {apt.pointsPerNight} pts/night</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${apt.available ? "bg-green-900/30 text-green-400" : "bg-red-900/30 text-red-400"}`}>
                    {apt.available ? "Available" : "Unavailable"}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Bookings */}
        {tab === "bookings" && (
          <div className="space-y-4">
            {members.flatMap((m) => m.bookings.map((b) => ({ ...b, memberName: m.fullName }))).length === 0 ? (
              <p className="text-muted-foreground">No bookings yet.</p>
            ) : (
              members.flatMap((m) =>
                m.bookings.map((b) => {
                  const apt = apartments.find((a) => a.id === b.apartmentId);
                  return (
                    <div key={b.id} className="luxury-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="font-heading font-bold">{m.fullName}</h3>
                        <p className="text-sm text-muted-foreground">{apt?.name} — {b.checkIn} to {b.checkOut}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        b.status === "confirmed" ? "bg-green-900/30 text-green-400" : "bg-red-900/30 text-red-400"
                      }`}>
                        {b.status}
                      </span>
                    </div>
                  );
                })
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
