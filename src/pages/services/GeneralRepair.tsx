import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import generalRepairImg from "@/assets/services/general-repair-service.jpg";
import { Hammer, CheckCircle, Clock, Shield } from "lucide-react";

export default function GeneralRepair() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <img
          src={generalRepairImg}
          alt="General Repair Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              General Repair Services
            </h1>
            <p className="text-xl text-white/90">
              Your all-in-one solution for home repairs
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
              Our general repair services cover a wide range of home maintenance and repair needs. From small fixes to larger projects, our skilled handymen can handle virtually any home repair task with professionalism and expertise.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We understand that home maintenance can be time-consuming and challenging. That's why we offer comprehensive handyman services to take care of your to-do list efficiently and affordably.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-foreground">Services Include:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Drywall Repair</h4>
                  <p className="text-muted-foreground">Fix holes, cracks, and damage in walls and ceilings</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Door & Window Repair</h4>
                  <p className="text-muted-foreground">Fix squeaky doors, broken hinges, and window issues</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Furniture Assembly</h4>
                  <p className="text-muted-foreground">Professional assembly of furniture and fixtures</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Minor Carpentry</h4>
                  <p className="text-muted-foreground">Install shelving, trim work, and custom solutions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Painting & Touch-ups</h4>
                  <p className="text-muted-foreground">Interior painting and color matching services</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground">Home Maintenance</h4>
                  <p className="text-muted-foreground">Regular upkeep and preventive maintenance tasks</p>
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
                  <Hammer className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Skilled Handymen</h3>
                <p className="text-muted-foreground">
                  Experienced professionals who can handle a wide variety of home repairs
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Flexible Scheduling</h3>
                <p className="text-muted-foreground">
                  We work around your schedule with convenient appointment times
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Satisfaction Guaranteed</h3>
                <p className="text-muted-foreground">
                  Quality workmanship with a 100% satisfaction guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Need General Repairs?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let us handle your home repair to-do list. Contact us today for reliable service!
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
