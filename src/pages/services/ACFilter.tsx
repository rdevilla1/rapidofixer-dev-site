import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import acFilterImg from "@/assets/services/ac-filter-service.jpg";
import { Wind, CheckCircle, Clock, Shield } from "lucide-react";

export default function ACFilter() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={acFilterImg}
          alt="A/C Filter Replacement Service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              A/C Filter Replacement Service
            </h1>
            <p className="text-xl text-white/90">
              Keep your air clean and your system running efficiently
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
              Regular A/C filter replacement is essential for maintaining optimal air quality and HVAC efficiency in your Houston home. Our professional filter replacement service ensures your system runs smoothly while improving indoor air quality.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We use high-quality filters that capture dust, allergens, and airborne particles, helping your HVAC system work more efficiently and potentially extending its lifespan.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-foreground">Service Benefits:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Improved Air Quality</h4>
                  <p className="text-muted-foreground">Remove dust, pollen, and allergens from your home</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Energy Efficiency</h4>
                  <p className="text-muted-foreground">Clean filters help your A/C run more efficiently</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">System Longevity</h4>
                  <p className="text-muted-foreground">Regular replacement extends HVAC system life</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Quick Service</h4>
                  <p className="text-muted-foreground">Fast, hassle-free filter replacement at your convenience</p>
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
                  <Wind className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Quality Filters</h3>
                <p className="text-muted-foreground">
                  We use premium filters that effectively capture airborne particles and allergens
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Convenient Scheduling</h3>
                <p className="text-muted-foreground">
                  Flexible appointment times that work with your busy schedule
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Professional Service</h3>
                <p className="text-muted-foreground">
                  Experienced technicians who ensure proper filter installation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Schedule Your Filter Replacement</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't wait until your A/C struggles! Schedule regular filter replacement today.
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
