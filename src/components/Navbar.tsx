import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Crown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Membership", path: "/membership" },
  { label: "Countries", path: "/countries" },
  { label: "Apartments", path: "/apartments" },
  { label: "Booking", path: "/booking" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { isLoggedIn, isAdmin, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Crown className="w-7 h-7 text-primary" />
          <span className="font-heading text-xl font-bold text-primary">Mahendra Club</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === item.path ? "text-primary" : "text-foreground/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {isLoggedIn && !isAdmin && (
            <Link to="/dashboard" className="text-sm font-medium text-foreground/70 hover:text-primary">
              Dashboard
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="text-sm font-medium text-foreground/70 hover:text-primary">
              Admin
            </Link>
          )}
          {isLoggedIn ? (
            <button onClick={logout} className="text-sm font-medium text-foreground/70 hover:text-primary">
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
              Login
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-primary/10 animate-fade-in">
          <div className="flex flex-col px-4 py-4 gap-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium py-2 ${
                  location.pathname === item.path ? "text-primary" : "text-foreground/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {isLoggedIn && !isAdmin && (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium py-2 text-foreground/70">
                Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-medium py-2 text-foreground/70">
                Admin
              </Link>
            )}
            {isLoggedIn ? (
              <button onClick={() => { logout(); setOpen(false); }} className="text-sm font-medium py-2 text-foreground/70 text-left">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium py-2 text-primary">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
