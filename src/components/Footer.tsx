import { Crown } from "lucide-react";

const Footer = () => (
  <footer className="bg-card border-t border-primary/10 py-12 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-6 h-6 text-primary" />
          <span className="font-heading text-lg font-bold text-primary">Mahendra Club</span>
        </div>
        <p className="text-muted-foreground text-sm">
          Experience luxury hospitality across the globe with exclusive membership privileges.
        </p>
      </div>
      <div>
        <h4 className="font-heading text-primary mb-3">Quick Links</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Membership Plans</li>
          <li>Browse Countries</li>
          <li>Luxury Apartments</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <div>
        <h4 className="font-heading text-primary mb-3">Contact</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>info@mahendraclub.com</li>
          <li>+91 1800 123 4567</li>
          <li>Mumbai, India</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-primary/10 text-center text-xs text-muted-foreground">
      © 2025 Mahendra Club. All rights reserved. | College Mini Project
    </div>
  </footer>
);

export default Footer;
