import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, ShieldCheck } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Login = () => {
  const [tab, setTab] = useState<"member" | "admin">("member");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const navigate = useNavigate();
  const { login, adminLogin } = useAuth();

  const handleMemberLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      toast.success("Welcome back!");
      navigate("/dashboard");
    } else {
      toast.error("Invalid email. Try: rajesh@example.com");
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(adminUser, adminPass)) {
      toast.success("Admin access granted.");
      navigate("/admin");
    } else {
      toast.error("Invalid admin credentials.");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <LogIn className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="font-heading text-3xl font-bold">Login</h1>
        </div>

        {/* Tabs */}
        <div className="flex mb-6 bg-secondary rounded-md overflow-hidden">
          <button
            onClick={() => setTab("member")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              tab === "member" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Member Login
          </button>
          <button
            onClick={() => setTab("admin")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              tab === "admin" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            <span className="flex items-center justify-center gap-1"><ShieldCheck className="w-4 h-4" /> Admin</span>
          </button>
        </div>

        <div className="luxury-card p-6 md:p-8">
          {tab === "member" ? (
            <form onSubmit={handleMemberLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rajesh@example.com"
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Any password (demo)"
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity">
                Login
              </button>
              <p className="text-center text-sm text-muted-foreground mt-4">
                Not a member? <Link to="/membership" className="text-primary hover:underline">Join Now</Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <input
                  type="text"
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="admin123"
                  className="w-full bg-input border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity">
                Admin Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
