import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, Clock, AlertCircle, Shield } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { contactSchema } from "@/lib/validationSchemas";
import { useRateLimit } from "@/hooks/useRateLimit";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { isBlocked, remainingTime, checkRateLimit, recordAttempt } = useRateLimit({
    maxAttempts: 3,
    windowMs: 15 * 60 * 1000, // 15 minutes
    storageKey: "contact_form_rate_limit",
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

    // honeypot
    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    const honeypot = (formData.get("website") as string) || "";
    if (honeypot.trim().length > 0) {
      // silently drop spam
      return;
    }

    const formValues = {
      firstName: (formData.get("firstName") as string) || "",
      lastName: (formData.get("lastName") as string) || "",
      email: (formData.get("email") as string) || "",
      phone: ((formData.get("phone") as string) || "").trim(),
      subject, // from Select
      message: (formData.get("message") as string) || "",
      honeypot,
    };

    // validate
    const validation = contactSchema.safeParse(formValues);

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach((err) => {
        const key = err.path[0] as string;
        if (key) fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);

      toast({
        title: "Validation Error",
        description: "Please check the form for errors.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const name = `${formValues.firstName} ${formValues.lastName}`.trim();

      // 1) write to DB
      const { error: insertError } = await supabase
        .from("contact_submissions")
        .insert([
          {
            name,
            email: formValues.email,
            phone: formValues.phone || null,
            subject: formValues.subject,
            message: formValues.message,
          },
        ]);

      if (insertError) {
        /* console.error("Insert error:", insertError); */
         console.error("Insert error:", {
          code: insertError.code,
          message: insertError.message,
          details: insertError.details,
          hint: insertError.hint,
        });
        throw insertError;
      }

      // 2) fire Edge Function to send email
 /*     const { data: fnData, error: fnError } = await supabase.functions.invoke("send-contact-submission", {
        body: {
          toEmail: ["info@rapidofixer.com", "rexdevilla@gmail.com"],
          contactData: {
            name: contactData.name,
            email: contactData.email,
            phone: contactData.phone,
            subject: contactData.subject,
            message: contactData.message,
            created_at: contactData.created_at,
          },
        },
      });

      if (fnError) {
        // email failed, but do not fail submission
        console.error("Email function error:", fnError);
      }
*/

      // after successful insert
      const payload = {
        toEmail: ["info@rapidofixer.com", "rexdevilla@gmail.com"], // edit as needed
        contactData: {
          name,
          email: formValues.email,
          phone: formValues.phone || null,
          subject: formValues.subject,
          message: formValues.message,
          created_at: new Date().toISOString()
        }
      };

      const { error: fnError } = await supabase.functions.invoke(
        "send-contact-submission",
        { body: payload }
      );

      if (fnError) {
        console.error("Email function error:", fnError);
        // do not fail the submission because email can be retried
      }

      // 3) record rate limit attempt
      try {
        await Promise.resolve(recordAttempt());
      } catch (rlErr) {
        console.warn("recordAttempt failed:", rlErr);
      }

      toast({
        title: "Message sent successfully!",
        description: "We'll respond to your inquiry within 2 hours during business hours.",
      });

      // 4) reset UI
      formEl.reset();
      setSubject("");
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Error",
        description: error?.message || "Failed to submit message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-foreground">Contact RapidoFixer</h1>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground">
              Get in touch with our team for support, questions, or to discuss your repair needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Phone className="text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Customer Service</h3>
                    <p className="text-sm text-muted-foreground">Phone: (832) 202-2222</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Email Support</h3>
                    <p className="text-sm text-muted-foreground">General: info@rapidofixer.com</p>
                    <p className="text-sm text-muted-foreground">Emergency Repair: emergency@rapidofixer.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Clock className="text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Business Hours</h3>
                    <p className="text-sm text-muted-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p className="text-sm text-muted-foreground">Saturday: 8:00 AM - 5:00 PM</p>
                    <p className="text-sm text-muted-foreground">Sunday: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Emergency Repair Service</h3>
                    <p className="text-sm text-muted-foreground">7 Days a week emergency repairs available</p>
                    <p className="text-sm text-muted-foreground">Call (832) 202-2222 for immediate assistance</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border rounded-lg p-8">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground mb-6">
                We'll respond to your inquiry within 2 hours during business hours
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

                <div className="grid grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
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
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={20}
                      className={errors.phone ? "border-destructive" : ""}
                    />
                    {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Select required value={subject} onValueChange={setSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="service">Service Question</SelectItem>
                      <SelectItem value="billing">Billing Support</SelectItem>
                      <SelectItem value="complaint">Complaint</SelectItem>
                      <SelectItem value="compliment">Compliment</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Please provide details about your inquiry..."
                    rows={6}
                    maxLength={2000}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                </div>

                <Button type="submit" className="w-full" disabled={loading || isBlocked}>
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>

              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Protected by rate limiting and spam detection</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
