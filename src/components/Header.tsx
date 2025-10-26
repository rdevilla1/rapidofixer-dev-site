import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import logo from "@/assets/rapido-logo-main.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPhoneDialog, setShowPhoneDialog] = useState(false);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Learn More", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Reviews", path: "/reviews" },
    { label: "Gallery", path: "/gallery" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-32">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Rapido Fixer" className="h-16 md:h-20 lg:h-24 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xlg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-lg font-medium transition-colors hover:text-primary ${
                  isActive(item.path) ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop buttons */}
          <div className="hidden xlg:flex items-center gap-4">
            <Link
              to="/service"
              className="inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-md font-semibold hover:bg-primary/90 transition-colors"
            >
              Request Service
            </Link>
            <a href="tel:8322022222" className="text-primary font-bold text-2xl">
              (832) 202-2222
            </a>
          </div>

          {/* Mobile/Tablet Contact Buttons */}
          <div className="hidden xxs:flex xlg:hidden items-center gap-2 flex-1 ml-4">
            <Button
              onClick={() => setShowPhoneDialog(true)}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold hover:bg-primary/90 transition-colors text-sm flex-1"
            >
              <Phone className="h-4 w-4 mr-1" />
              Call Us
            </Button>
            <Button
              onClick={() => setShowEmailDialog(true)}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold hover:bg-primary/90 transition-colors text-sm flex-1"
            >
              <Mail className="h-4 w-4 mr-1" />
              Email Us
            </Button>
            <button
              className="p-2 ml-2 flex-shrink-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Phone Contact Buttons (circular icons only on mobile) */}
          <div className="flex xxs:hidden items-center gap-2">
            <Button
              onClick={() => setShowPhoneDialog(true)}
              className="h-10 w-10 rounded-full shadow-lg hover:scale-110 transition-transform p-0"
              size="icon"
            >
              <Phone className="h-5 w-5" />
            </Button>
            <Button
              onClick={() => setShowEmailDialog(true)}
              className="h-10 w-10 rounded-full shadow-lg hover:scale-110 transition-transform p-0"
              size="icon"
            >
              <Mail className="h-5 w-5" />
            </Button>
            <button
              className="p-2 ml-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xlg:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 ${
                    isActive(item.path) ? "text-primary" : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/service"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-md font-semibold hover:bg-primary/90 transition-colors text-center justify-center"
              >
                Request Service
              </Link>
            </nav>
          </div>
        )}
      </div>

      {/* Phone Dialog */}
      <Dialog open={showPhoneDialog} onOpenChange={setShowPhoneDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Call Us</DialogTitle>
            <DialogDescription>
              Tap the number below to call us directly
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <Phone className="h-16 w-16 text-primary" />
            <a
              href="tel:8322022222"
              className="text-3xl font-bold text-primary hover:text-primary/90 transition-colors"
            >
              (832) 202-2222
            </a>
          </div>
        </DialogContent>
      </Dialog>

      {/* Email Dialog */}
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Email Us</DialogTitle>
            <DialogDescription>
              Tap the email below to send us a message
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <Mail className="h-16 w-16 text-primary" />
            <a
              href="mailto:info@rapidofixer.com"
              className="text-xl font-bold text-primary hover:text-primary/90 transition-colors break-all"
            >
              info@rapidofixer.com
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
};
