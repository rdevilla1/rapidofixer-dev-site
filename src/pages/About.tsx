import { CheckCircle } from "lucide-react";

export const About = () => {
  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-foreground">About RapidoFixer</h1>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground">
              Your trusted partner for professional home repair services across Houston
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-foreground">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    RapidoFixer was founded with a simple mission: to connect Houston homeowners with the most qualified, reliable handymen in their area. We understand that finding trustworthy repair professionals can be challenging, which is why we've built a comprehensive network of experienced and fully insured contractors.
                  </p>
                  <p>
                    Our rigorous vetting process ensures that every contractor in our network meets our high standards for professionalism, quality workmanship, and customer service. From emergency plumbing repairs to complete home renovation, we're here to solve your home repair challenges efficiently and affordably.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-foreground">Why Choose Us?</h2>
                <p className="text-muted-foreground">
                  We believe that quality home repairs shouldn't be a gamble. That's why we've created a platform that prioritizes transparency, reliability, and customer satisfaction above all else.
                </p>
              </div>
            </div>

            <div className="bg-card border rounded-lg p-8 shadow-sm">
              <h3 className="text-lg md:text-xl font-bold mb-6 text-black">Our Commitment</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Thorough background checks</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Fully insured professionals</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Transparent and upfront pricing</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Quality workmanship guarantee</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">7 days a week emergency service availability</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Comprehensive customer support</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-black"><span className="font-semibold">Houston-wide service coverage</span></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
