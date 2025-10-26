import { Link } from "react-router-dom";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">RapidoFixer</h3>
            <p className="text-white text-sm leading-relaxed">
              Your trusted partner for professional home repair services across Houston. Connecting homeowners with fully insured handymen who deliver quality workmanship and reliable service.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services/plumbing" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Plumbing
                </Link>
              </li>
              <li>
                <Link to="/services/electrical" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Electrical
                </Link>
              </li>
              <li>
                <Link to="/services/ac-filter" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  A/C Filter Replacement
                </Link>
              </li>
              <li>
                <Link to="/services/general-repair" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  General Repair
                </Link>
              </li>
              <li>
                <Link to="/services/emergency-repair" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Emergency Repair Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Learn More
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/reviews" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/gallery" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/vendor" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                   Pro Sign-Up
                </Link>
              </li>
              <li>
                <Link to="/login" onClick={scrollToTop} className="text-white hover:text-white/80 text-sm transition-colors">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-white text-sm">Phone: (832) 202-2222</li>
              <li className="text-white text-sm">Email: info@rapidofixer.com</li>
              <li className="text-white text-sm">Emergency Repair: Available 7 Days</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/90 text-sm">
            © {new Date().getFullYear()} RapidoFixer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
