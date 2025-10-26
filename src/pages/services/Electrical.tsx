import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import electricalImg from "@/assets/services/electrical-service.jpg";
import { Zap, CheckCircle, Clock, Shield } from "lucide-react";

export default function Electrical() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={electricalImg}
          alt="Professional Electrical Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Professional Electrical Services
            </h1>
            <p className="text-xl text-white/90">
              Safe and reliable electrical solutions for your home
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Service Overview</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Our licensed electricians provide comprehensive electrical services for residential properties throughout Houston. We prioritize safety and code compliance while delivering efficient, high-quality electrical work.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              From simple repairs to complete electrical panel upgrades, our team has the expertise to handle all your electrical needs with precision and professionalism.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-foreground">Services Include:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Outlet & Switch Repair</h4>
                  <p className="text-muted-foreground">Fix or replace faulty outlets, switches, and GFCI outlets</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Lighting Installation</h4>
                  <p className="text-muted-foreground">Install ceiling fans, light fixtures, and recessed lighting</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Panel Upgrades</h4>
                  <p className="text-muted-foreground">Upgrade electrical panels and circuit breakers</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Wiring Services</h4>
                  <p className="text-muted-foreground">Repair or upgrade home electrical wiring</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-center text-foreground">
              Why Choose RapidoFixer?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Licensed Electricians</h3>
                <p className="text-muted-foreground">
                  All work performed by licensed, certified electricians following NEC codes
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Quick Response</h3>
                <p className="text-muted-foreground">
                  Emergency electrical services available with rapid response times
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Safety First</h3>
                <p className="text-muted-foreground">
                  Comprehensive safety inspections and compliance with all local codes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Need Electrical Service?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today for safe, professional electrical services. We're here to help 7 days a week!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/service">
              <Button size="lg">Request Service</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
