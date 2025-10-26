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
import { Shield } from "lucide-react";
import { houstonCities } from "@/data/houstonCities";
import { supabase } from "@/integrations/supabase/client";
import { serviceRequestSchema } from "@/lib/validationSchemas";
import { useRateLimit } from "@/hooks/useRateLimit";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const ServiceRequestForm = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { isBlocked, remainingTime, checkRateLimit, recordAttempt } = useRateLimit({
    maxAttempts: 2,
    windowMs: 30 * 60 * 1000, // 30 minutes
    storageKey: "service_request_rate_limit",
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
    
    try {
      const formData = new FormData(e.currentTarget);
      const formValues = {
        firstName: formData.get("firstName") as string,
        lastName: formData.get("lastName") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string,
        address: formData.get("address") as string,
        city,
        zipCode: formData.get("zipCode") as string,
        serviceCategory,
        priority,
        propertyType: propertyType || "",
        description: formData.get("description") as string,
        preferredDate: (formData.get("preferredDate") as string) || "",
        honeypot: formData.get("website") as string,
      };

      const validation = serviceRequestSchema.safeParse(formValues);
      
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

      const { data: serviceData, error } = await supabase
        .from("service_requests")
        .insert([{
          first_name: formValues.firstName,
          last_name: formValues.lastName,
          phone: formValues.phone,
          email: formValues.email,
          address: formValues.address,
          city: formValues.city,
          zip_code: formValues.zipCode,
          service_category: formValues.serviceCategory,
          priority: formValues.priority,
          property_type: formValues.propertyType || null,
          description: formValues.description,
          preferred_date: formValues.preferredDate || null,
        }])
        .select()
        .single();

      if (error) {
        console.error("Insert error:", error);
        toast({
          title: "Error",
          description: "Failed to submit request. Please try again.",
          variant: "destructive",
        });
      } else {
        // Send email notification
        try {
          await supabase.functions.invoke("send-service-request", {
            body: {
              toEmail: "info@rapidofixer.com",
              serviceData: {
                first_name: serviceData.first_name,
                last_name: serviceData.last_name,
                phone: serviceData.phone,
                email: serviceData.email,
                address: serviceData.address,
                city: serviceData.city,
                zip_code: serviceData.zip_code,
                service_category: serviceData.service_category,
                priority: serviceData.priority,
                property_type: serviceData.property_type,
                description: serviceData.description,
                preferred_date: serviceData.preferred_date,
                created_at: serviceData.created_at,
              },
            },
          });
        } catch (emailError) {
          console.error("Email notification failed:", emailError);
          // Don't fail the submission if email fails
        }

        recordAttempt();
        toast({
          title: "Service request submitted!",
          description: "We'll connect you with a qualified vendor shortly.",
        });
        
        e.currentTarget.reset();
        setCity("");
        setServiceCategory("");
        setPriority("");
        setPropertyType("");
      }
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
      <h2 className="text-2xl font-bold mb-2">Request a Service</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Fill out the form below and we'll connect you with a qualified vendor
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
              <Label htmlFor="phone">Primary Phone *</Label>
              <Input id="phone" name="phone" type="tel" required />
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" name="email" type="email" required />
            </div>

            <div className="lg:col-span-2">
              <Label htmlFor="address">Property Address *</Label>
              <Input id="address" name="address" placeholder="Street address" required />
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
              <Input id="zipCode" name="zipCode" pattern="[0-9]{5}(-[0-9]{4})?" required />
            </div>

            <div>
              <Label htmlFor="serviceCategory">Service Category *</Label>
              <Select required value={serviceCategory} onValueChange={setServiceCategory}>
                <SelectTrigger>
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
            </div>
            <div>
              <Label htmlFor="priority">Priority Level *</Label>
              <Select required value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emergency">Emergency (Same Day)</SelectItem>
                  <SelectItem value="urgent">Urgent (24-48 Hours)</SelectItem>
                  <SelectItem value="standard">Standard (3-5 Days)</SelectItem>
                  <SelectItem value="flexible">Flexible (1-2 Weeks)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="propertyType">Property Type</Label>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single-family">Single Family Home</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="condo">Condominium</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="preferredDate">Preferred Service Date</Label>
              <Input id="preferredDate" name="preferredDate" type="date" />
            </div>

            <div className="lg:col-span-2">
              <Label htmlFor="description">Detailed Description of Issue *</Label>
              <Textarea
                id="description"
                name="description"
                required
                placeholder="Please provide a detailed description of the repair needed..."
                rows={4}
                maxLength={2000}
                className={errors.description ? "border-destructive" : ""}
              />
              {errors.description && <p className="text-sm text-destructive mt-1">{errors.description}</p>}
            </div>
        </div>

        <Button type="submit" className="w-full text-lg py-6" disabled={loading || isBlocked}>
          {loading ? "Submitting..." : "Submit Service Request"}
        </Button>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>Protected by rate limiting and spam detection</span>
        </div>
      </form>
    </div>
  );
};
