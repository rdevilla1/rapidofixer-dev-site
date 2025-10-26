import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import emergencyImg from "@/assets/services/emergency-service.jpg";
import { AlertCircle, CheckCircle, Clock, Shield } from "lucide-react";

export default function EmergencyRepair() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={emergencyImg}
          alt="Emergency Repair Service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Emergency Repair Service
            </h1>
            <p className="text-xl text-white/90">
              7 days urgent repairs when you need them most
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/10 border-l-4 border-primary p-6 mb-8 rounded">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">Available 7 Days a Week</h3>
                  <p className="text-muted-foreground">
                    Call us at <a href="tel:8322022222" className="text-primary font-semibold hover:underline">(832) 202-2222</a> for immediate emergency service
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6 text-foreground">Service Overview</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Home emergencies don't wait for business hours. Our emergency repair service is available 7 days a week to handle urgent situations that require immediate attention. We respond quickly to minimize damage and restore safety to your home.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether it's a burst pipe flooding your home, electrical issues creating safety hazards, or any other urgent repair need, our experienced technicians are ready to respond with the tools and expertise to resolve the problem quickly.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-foreground">Emergency Services Include:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Burst Pipes & Leaks</h4>
                  <p className="text-muted-foreground">Stop water damage with immediate plumbing repairs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Electrical Emergencies</h4>
                  <p className="text-muted-foreground">Address power outages and safety hazards quickly</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">HVAC Failures</h4>
                  <p className="text-muted-foreground">Urgent A/C or heating system repairs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Structural Damage</h4>
                  <p className="text-muted-foreground">Emergency repairs to doors, windows, and walls</p>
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
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Rapid Response</h3>
                <p className="text-muted-foreground">
                  Fast arrival times to minimize damage and restore safety quickly
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Fully Equipped</h3>
                <p className="text-muted-foreground">
                  Our technicians arrive with tools and materials to handle most emergencies
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Available 7 Days</h3>
                <p className="text-muted-foreground">
                  Emergency service available every day of the week when you need it
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Have an Emergency?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't wait! Call us immediately for fast emergency repair service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:8322022222">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Call Now: (832) 202-2222
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
