import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Briefcase, DollarSign, Smartphone, TrendingUp, Users, Zap, Shield } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { vendorSchema } from "@/lib/validationSchemas";
import { useRateLimit } from "@/hooks/useRateLimit";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const Vendor = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [primaryTrade, setPrimaryTrade] = useState("");
  const [otherTrade, setOtherTrade] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { isBlocked, remainingTime, checkRateLimit, recordAttempt } = useRateLimit({
    maxAttempts: 2,
    windowMs: 60 * 60 * 1000, // 60 minutes
    storageKey: "vendor_application_rate_limit",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    
    // Check rate limit
    if (!checkRateLimit()) {
      toast({
        title: "Too many submissions",
        description: `Please wait ${remainingTime} seconds before submitting again.`,
        variant: "destructive",
      });
      return;
    }
    
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const finalTrade = primaryTrade === "other" ? otherTrade : primaryTrade;
    const formValues = {
      businessName: formData.get("businessName") as string,
      contactPerson: formData.get("contactPerson") as string,
      email: formData.get("email") as string,
      businessPhone: formData.get("businessPhone") as string,
      primaryTrade: finalTrade,
      yearsInBusiness: formData.get("yearsInBusiness") as string,
      licenseNumber: formData.get("licenseNumber") as string,
      honeypot: formData.get("website") as string,
    };

    // Validate input
    const validation = vendorSchema.safeParse(formValues);
    
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      setLoading(false);
      toast({
        title: "Validation Error",
        description: "Please check the form for errors.",
        variant: "destructive",
      });
      return;
    }

    const { error } = await supabase
      .from("vendor_applications")
      .insert({
        business_name: formValues.businessName,
        contact_name: formValues.contactPerson,
        email: formValues.email,
        phone: formValues.businessPhone,
        services: [finalTrade],
        license_number: formValues.licenseNumber,
        insurance: true,
        years_experience: validation.data.yearsInBusiness as number,
        service_area: "Houston, TX",
      });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } else {
      recordAttempt();
      toast({
        title: "Application submitted!",
        description: "We'll review your application and contact you within 2-3 business days.",
      });
      e.currentTarget.reset();
      setPrimaryTrade("");
      setOtherTrade("");
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Partner With RapidoFixer</h1>
            <p className="text-xl text-muted-foreground">
              Join our network of trusted vendors and grow your business with qualified leads
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Why Join Our Network?</h2>
              <p className="text-muted-foreground">
                RapidoFixer provides a platform for skilled vendors to connect with homeowners who need quality repair services. We handle the marketing, customer acquisition, and initial screening, so you can focus on what you do best - delivering excellent service.
              </p>
              <p className="text-muted-foreground">
                Our vendors enjoy steady work, fair compensation, and the support of a professional organization that values quality workmanship and customer satisfaction.
              </p>
            </div>

            <div className="bg-card border rounded-lg p-8">
              <h3 className="text-xl font-bold mb-6 text-foreground">Vendor Benefits</h3>
              <ul className="space-y-4">
                {[
                  { icon: Briefcase, text: "Steady stream of qualified leads" },
                  { icon: DollarSign, text: "Competitive compensation rates" },
                  { icon: Smartphone, text: "Easy-to-use vendor portal" },
                  { icon: TrendingUp, text: "Business growth opportunities" },
                  { icon: Users, text: "Professional support team" },
                  { icon: Zap, text: "Fast, reliable payment processing" },
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <item.icon className="text-primary flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-muted-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-2">Vendor Application</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Complete this application to join our professional vendor network
            </p>
            
            {isBlocked && (
              <Alert className="mb-6">
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Rate limit exceeded. Please wait {remainingTime} seconds before submitting again.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field */}
              <input 
                type="text" 
                name="website" 
                tabIndex={-1}
                autoComplete="off"
                className="absolute left-[-9999px]"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessName">Business Name *</Label>
                  <Input id="businessName" name="businessName" required />
                </div>
                <div>
                  <Label htmlFor="businessType">Business Type *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sole-proprietorship">Sole Proprietorship</SelectItem>
                      <SelectItem value="llc">LLC</SelectItem>
                      <SelectItem value="corporation">Corporation</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="soleproprietorship">Sole Proprietorship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactPerson">Contact Person *</Label>
                  <Input id="contactPerson" name="contactPerson" required />
                </div>
                <div>
                  <Label htmlFor="title">Title/Position</Label>
                  <Input id="title" name="title" placeholder="e.g., Owner, Manager" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessPhone">Business Phone *</Label>
                  <Input id="businessPhone" name="businessPhone" type="tel" required />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
              </div>

              <div>
                <Label htmlFor="businessAddress">Business Address</Label>
                <Input id="businessAddress" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="yearsInBusiness">Years in Business *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-2">1-2 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="6-10">6-10 years</SelectItem>
                      <SelectItem value="11-20">11-20 years</SelectItem>
                      <SelectItem value="20+">20+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="employees">Number of Employees</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Just me</SelectItem>
                      <SelectItem value="2-5">2-5 employees</SelectItem>
                      <SelectItem value="6-10">6-10 employees</SelectItem>
                      <SelectItem value="11-25">11-25 employees</SelectItem>
                      <SelectItem value="25+">25+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="primaryTrade">Primary Trade/Specialty *</Label>
                <Select required value={primaryTrade} onValueChange={setPrimaryTrade}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select primary trade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plumbing">Plumbing</SelectItem>
                    <SelectItem value="electrical">Electrical</SelectItem>
                    <SelectItem value="ac-filter">A/C Filter Replacement</SelectItem>
                    <SelectItem value="general-vendor">General Vendor</SelectItem>
                    <SelectItem value="appliance-repair">Appliance Repair</SelectItem>
                    <SelectItem value="flooring">Flooring</SelectItem>
                    <SelectItem value="painting">Painting</SelectItem>
                    <SelectItem value="handyman">Handyman Services</SelectItem>
                    <SelectItem value="tv-mounting">TV Mounting</SelectItem>
                    <SelectItem value="picture-hanging">Picture/Mirror Hanging</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {primaryTrade === "other" && (
                <div>
                  <Label htmlFor="otherTrade">Specify Your Trade/Specialty *</Label>
                  <Input 
                    id="otherTrade" 
                    name="otherTrade"
                    value={otherTrade}
                    onChange={(e) => setOtherTrade(e.target.value)}
                    placeholder="Enter your trade or specialty"
                    required
                    maxLength={100}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="yearsInBusiness">Years in Business *</Label>
                  <Input 
                    id="yearsInBusiness" 
                    name="yearsInBusiness" 
                    type="number" 
                    required 
                    min={0}
                    max={100}
                    className={errors.yearsInBusiness ? "border-destructive" : ""}
                  />
                  {errors.yearsInBusiness && <p className="text-sm text-destructive mt-1">{errors.yearsInBusiness}</p>}
                </div>
                <div>
                  <Label htmlFor="licenseNumber">License Number</Label>
                  <Input 
                    id="licenseNumber" 
                    name="licenseNumber" 
                    maxLength={50}
                    className={errors.licenseNumber ? "border-destructive" : ""}
                  />
                  {errors.licenseNumber && <p className="text-sm text-destructive mt-1">{errors.licenseNumber}</p>}
                </div>
                <div>
                  <Label htmlFor="licenseExpiration">License Expiration Date</Label>
                  <Input id="licenseExpiration" type="date" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="insuranceCarrier">Insurance Carrier</Label>
                  <Input id="insuranceCarrier" />
                </div>
                <div>
                  <Label htmlFor="policyNumber">Insurance Policy Number</Label>
                  <Input id="policyNumber"  />
                </div>
              </div>

              <div>
                <Label htmlFor="serviceDescription">Detailed Service Description *</Label>
                <Textarea
                  id="serviceDescription"
                  required
                  placeholder="Provide a detailed description of all services you offer, including any specialties, certifications, or unique capabilities..."
                  rows={6}
                />
              </div>

              <div>
                <Label htmlFor="whyJoin">Why do you want to join our network?</Label>
                <Textarea
                  id="whyJoin"
                  placeholder="Tell us about your business goals and how our platform can help you grow your customer base..."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="references">Business References</Label>
                <Textarea
                  id="references"
                  placeholder="Please provide 3 business references with contact information (name, company, phone, email)..."
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full text-lg py-6" disabled={loading || isBlocked}>
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Protected by rate limiting and spam detection</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
