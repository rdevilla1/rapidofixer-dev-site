import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Shield } from "lucide-react";
import { houstonCities } from "@/data/houstonCities";
import { supabase } from "@/integrations/supabase/client";
import { callBackRequestSchema } from "@/lib/validationSchemas";
import { useRateLimit } from "@/hooks/useRateLimit";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const CallBackForm = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { isBlocked, remainingTime, checkRateLimit, recordAttempt } = useRateLimit({
    maxAttempts: 2,
    windowMs: 30 * 60 * 1000, // 30 minutes
    storageKey: "call_back_rate_limit",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    
    if (!checkRateLimit()) {
      toast({
        title: "Too many submissions",
        description: `Please wait ${remainingTime} seconds before submitting again.`,
        variant: "destructive",
      });
      return;
    }
    
    setLoading(true);
    const form = e.currentTarget; // Store form reference before async operations
    
    try {
      const formData = new FormData(form);
      const formValues = {
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        city,
        zipCode: formData.get("zipCode") as string,
        serviceCategory,
        honeypot: formData.get("website") as string,
      };

      const validation = callBackRequestSchema.safeParse(formValues);
      
      if (!validation.success) {
        const fieldErrors: Record<string, string> = {};
        validation.error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
        toast({
          title: "Validation Error",
          description: "Please check the form for errors.",
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase
        .from("call_back_requests")
        .insert([{
          first_name: formValues.firstName,
          last_name: formValues.lastName,
          email: formValues.email,
          phone: formValues.phone,
          city: formValues.city,
          zip_code: formValues.zipCode,
          service_category: formValues.serviceCategory,
        }]);

      if (error) {
        console.error("Insert error:", {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
        });
        toast({
          title: "Error",
          description: "Failed to submit request. Please try again.",
          variant: "destructive",
        });
        return;
      }

      // Send email notification
      const payload = {
        toEmail: "info@rapidofixer.com",
        callbackData: {
          first_name: formValues.firstName,
          last_name: formValues.lastName,
          email: formValues.email,
          phone: formValues.phone,
          city: formValues.city,
          zip_code: formValues.zipCode,
          service_category: formValues.serviceCategory,
          created_at: new Date().toISOString(),
        },
      };

      const { error: fnError } = await supabase.functions.invoke(
        "send-callback-request",
        { body: payload }
      );

      if (fnError) {
        console.error("Email function error:", fnError);
        // Don't fail the submission if email fails
      }

      recordAttempt();
      toast({
        title: "Request submitted!",
        description: "We'll call you back soon to discuss your needs.",
      });
      
      form.reset();
      setCity("");
      setServiceCategory("");
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-card border rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold mb-2">Request A Call Back</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Fill out the form below and we'll call you back to discuss your service needs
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
        <input 
          type="text" 
          name="website" 
          tabIndex={-1}
          autoComplete="off"
          className="absolute left-[-9999px]"
          aria-hidden="true"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="firstName">First Name *</Label>
            <Input 
              id="firstName" 
              name="firstName" 
              required 
              maxLength={50}
              className={errors.firstName ? "border-destructive" : ""}
            />
            {errors.firstName && <p className="text-sm text-destructive mt-1">{errors.firstName}</p>}
          </div>
          <div>
            <Label htmlFor="lastName">Last Name *</Label>
            <Input 
              id="lastName" 
              name="lastName" 
              required 
              maxLength={50}
              className={errors.lastName ? "border-destructive" : ""}
            />
            {errors.lastName && <p className="text-sm text-destructive mt-1">{errors.lastName}</p>}
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              required 
              maxLength={255}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
          </div>
          <div>
            <Label htmlFor="phone">Primary Phone *</Label>
            <Input 
              id="phone" 
              name="phone" 
              type="tel" 
              required 
              maxLength={20}
              className={errors.phone ? "border-destructive" : ""}
            />
            {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
          </div>
          <div>
            <Label htmlFor="city">Enter your city in Greater Houston *</Label>
            <Input 
              id="city" 
              name="city" 
              required 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Houston, Katy, Sugar Land"
              maxLength={100}
              className={errors.city ? "border-destructive" : ""}
            />
            {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
          </div>
          <div>
            <Label htmlFor="zipCode">ZIP Code *</Label>
            <Input 
              id="zipCode" 
              name="zipCode" 
              pattern="[0-9]{5}(-[0-9]{4})?" 
              required 
              className={errors.zipCode ? "border-destructive" : ""}
            />
            {errors.zipCode && <p className="text-sm text-destructive mt-1">{errors.zipCode}</p>}
          </div>
          <div className="lg:col-span-2">
            <Label htmlFor="serviceCategory">Service Category *</Label>
            <Select required value={serviceCategory} onValueChange={setServiceCategory}>
              <SelectTrigger className={errors.serviceCategory ? "border-destructive" : ""}>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plumbing">Plumbing</SelectItem>
                <SelectItem value="electrical">Electrical</SelectItem>
                <SelectItem value="ac-filter">A/C Filter Replacement</SelectItem>
                <SelectItem value="general-repair">General Home Repair</SelectItem>
                <SelectItem value="appliance">Appliance Repair</SelectItem>
                <SelectItem value="flooring">Flooring</SelectItem>
                <SelectItem value="painting">Painting</SelectItem>
                <SelectItem value="drywall">Drywall</SelectItem>
                <SelectItem value="windows-doors">Windows & Doors</SelectItem>
                <SelectItem value="tv-mounting">TV Mounting</SelectItem>
                <SelectItem value="picture-hanging">Picture/Mirror Hanging</SelectItem>
              </SelectContent>
            </Select>
            {errors.serviceCategory && <p className="text-sm text-destructive mt-1">{errors.serviceCategory}</p>}
          </div>
        </div>

        <Button type="submit" className="w-full text-lg py-6" disabled={loading || isBlocked}>
          {loading ? "Submitting..." : "Request Call Back"}
        </Button>
        
        <p className="text-xs text-muted-foreground text-center">
          By submitting your email address, you consent to receive communications about our services, updates, and promotions. You also agree to our Terms of Service and Privacy Policy. You may unsubscribe at any time.
        </p>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
          <Shield className="h-4 w-4" />
          <span>Protected by rate limiting and spam detection</span>
        </div>
      </form>
    </div>
  );
};
