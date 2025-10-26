import { Link } from "react-router-dom";
import { CheckCircle, Shield, Zap, DollarSign } from "lucide-react";
import heroImage from "@/assets/hero-handyman.jpg";
import { CallBackForm } from "@/components/CallBackForm";

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white pt-40 pb-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Professional handyman services" 
            className="w-full h-full object-cover object-[center_30%]"
          />
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight">
                Professional Home Repair Services <span className="text-primary">Across Houston</span>
              </h1>
              <p className="text-base md:text-lg lg:text-xl mb-8 opacity-90">
                Connect with a fully insured handyman who delivers quality workmanship and reliable service. Your trusted partner for all home repair needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/service"
                  className="inline-flex bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all transform hover:scale-105"
                >
                  Get Free Quote
                </Link>
                <Link
                  to="/about"
                  className="inline-flex border-2 border-white/30 text-white px-8 py-3 rounded-md font-semibold hover:bg-white/10 transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-2">1,000+</div>
                <div className="text-xs md:text-sm opacity-80">Projects Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-2">100+</div>
                <div className="text-xs md:text-sm opacity-80">Greater Houston Cities</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-2">7-Day</div>
                <div className="text-xs md:text-sm opacity-80">Emergency Repair Service</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg text-center">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-primary mb-2">4.9★</div>
                <div className="text-xs md:text-sm opacity-80">Average Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-16 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-primary-foreground" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Insured</h3>
              <p className="text-muted-foreground text-sm">All handymen verified and insured</p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-primary-foreground" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Warranty</h3>
              <p className="text-muted-foreground text-sm">All repairs covered for 90 days.</p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-primary-foreground" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Fast Response</h3>
              <p className="text-muted-foreground text-sm">Same-day service available</p>
            </div>

            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-primary-foreground" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Fair Pricing</h3>
              <p className="text-muted-foreground text-sm">Honest rates with no surprises</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call Back Form Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Get Started Today</h2>
              <p className="text-base md:text-lg text-muted-foreground">
                Request a callback, and we'll match you with the right pro to get the job done fast
              </p>
            </div>
            <CallBackForm />
          </div>
        </div>
      </section>
    </div>
  );
};
