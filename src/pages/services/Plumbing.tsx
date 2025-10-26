import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import plumbingImg from "@/assets/services/plumbing-service.jpg";
import { Wrench, CheckCircle, Clock, Shield } from "lucide-react";

export default function Plumbing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={plumbingImg}
          alt="Professional Plumbing Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Professional Plumbing Services
            </h1>
            <p className="text-xl text-white/90">
              Expert plumbing solutions for your home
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
              Our professional plumbing services cover all your residential plumbing needs. From minor repairs to major installations, our licensed and insured plumbers deliver quality workmanship with attention to detail.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you're dealing with a leaky faucet, clogged drain, water heater issues, or need a complete bathroom renovation, RapidoFixer has you covered with fast, reliable service.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-foreground">Services Include:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Leak Repairs</h4>
                  <p className="text-muted-foreground">Fix dripping faucets, pipe leaks, and water line issues</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Drain Cleaning</h4>
                  <p className="text-muted-foreground">Clear clogged sinks, toilets, and sewer lines</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Water Heater Service</h4>
                  <p className="text-muted-foreground">Installation, repair, and maintenance</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Fixture Installation</h4>
                  <p className="text-muted-foreground">Install sinks, toilets, showers, and faucets</p>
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
                  <Wrench className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Licensed & Insured</h3>
                <p className="text-muted-foreground">
                  All our plumbers are fully licensed, insured, and background-checked professionals
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Same-Day Service</h3>
                <p className="text-muted-foreground">
                  Fast response times with same-day service available for urgent plumbing needs
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Quality Guarantee</h3>
                <p className="text-muted-foreground">
                  We stand behind our work with a satisfaction guarantee on all services
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Need Plumbing Service?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get in touch with us today for fast, reliable plumbing services. We're available 7 days a week!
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
