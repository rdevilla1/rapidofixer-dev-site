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
import { Shield, Upload, X } from "lucide-react";
import { houstonCities } from "@/data/houstonCities";
import { supabase } from "@/integrations/supabase/client";
import { serviceRequestSchema } from "@/lib/validationSchemas";
import { useRateLimit } from "@/hooks/useRateLimit";
import { Alert, AlertDescription } from "@/components/ui/alert";

export const ServiceRequest = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  
  const { isBlocked, remainingTime, checkRateLimit, recordAttempt } = useRateLimit({
    maxAttempts: 2,
    windowMs: 30 * 60 * 1000, // 30 minutes
    storageKey: "service_request_rate_limit",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles: File[] = [];
    let hasErrors = false;
    
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    const maxSize = 2 * 1024 * 1024; // 2MB
    
    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a valid image format (JPG, PNG, PDF only)`,
          variant: "destructive",
        });
        hasErrors = true;
        continue;
      }
      
      if (file.size > maxSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds 2MB limit`,
          variant: "destructive",
        });
        hasErrors = true;
        continue;
      }
      
      validFiles.push(file);
    }
    
    if (images.length + validFiles.length > 3) {
      toast({
        title: "Too many images",
        description: "Maximum 3 images allowed",
        variant: "destructive",
      });
      e.target.value = '';
      return;
    }
    
    if (hasErrors) {
      e.target.value = '';
    }
    
    if (validFiles.length > 0) {
      setImages([...images, ...validFiles]);
    }
    
    e.target.value = '';
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles: File[] = [];
    let hasErrors = false;
    
    const validTypes = ['video/mp4', 'video/quicktime'];
    const maxSize = 4 * 1024 * 1024; // 4MB
    
    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a valid video format (MP4, MOV only)`,
          variant: "destructive",
        });
        hasErrors = true;
        continue;
      }
      
      if (file.size > maxSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds 4MB limit`,
          variant: "destructive",
        });
        hasErrors = true;
        continue;
      }
      
      validFiles.push(file);
    }
    
    if (videos.length + validFiles.length > 2) {
      toast({
        title: "Too many videos",
        description: "Maximum 2 videos allowed",
        variant: "destructive",
      });
      e.target.value = '';
      return;
    }
    
    if (hasErrors) {
      e.target.value = '';
    }
    
    if (validFiles.length > 0) {
      setVideos([...videos, ...validFiles]);
    }
    
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setVideos(videos.filter((_, i) => i !== index));
  };

  const uploadFiles = async (requestId: string) => {
    const imageUrls: string[] = [];
    const videoUrls: string[] = [];

    // Upload images
    for (const image of images) {
      const fileName = `${requestId}/${Date.now()}-${image.name}`;
      const { data, error } = await supabase.storage
        .from('service-request-images')
        .upload(fileName, image);
      
      if (error) {
        console.error('Image upload error:', error);
        toast({
          title: "Image upload failed",
          description: `Failed to upload ${image.name}: ${error.message}`,
          variant: "destructive",
        });
      } else if (data) {
        const { data: { publicUrl } } = supabase.storage
          .from('service-request-images')
          .getPublicUrl(fileName);
        imageUrls.push(publicUrl);
      }
    }

    // Upload videos
    for (const video of videos) {
      const fileName = `${requestId}/${Date.now()}-${video.name}`;
      const { data, error } = await supabase.storage
        .from('service-request-videos')
        .upload(fileName, video);
      
      if (error) {
        console.error('Video upload error:', error);
        toast({
          title: "Video upload failed",
          description: `Failed to upload ${video.name}: ${error.message}`,
          variant: "destructive",
        });
      } else if (data) {
        const { data: { publicUrl } } = supabase.storage
          .from('service-request-videos')
          .getPublicUrl(fileName);
        videoUrls.push(publicUrl);
      }
    }

    return { imageUrls, videoUrls };
  };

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

      // Validate input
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

      // Generate UUID for the request
      const requestId = crypto.randomUUID();

      const { error } = await supabase
        .from("service_requests")
        .insert({
          id: requestId,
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
        });

      if (error) {
        console.error("Database error:", {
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

      let finalImageUrls: string[] = [];
      let finalVideoUrls: string[] = [];

      // Upload files if any
      if (images.length > 0 || videos.length > 0) {
        const { imageUrls, videoUrls } = await uploadFiles(requestId);
        finalImageUrls = imageUrls;
        finalVideoUrls = videoUrls;
        
        // Update the request with file URLs
        await supabase
          .from("service_requests")
          .update({
            image_urls: imageUrls.length > 0 ? imageUrls : null,
            video_urls: videoUrls.length > 0 ? videoUrls : null,
          })
          .eq("id", requestId);
      }

      // Send email notification
      const payload = {
        toEmail: "info@rapidofixer.com",
        serviceData: {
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
          created_at: new Date().toISOString(),
          image_urls: finalImageUrls,
          video_urls: finalVideoUrls,
        },
      };

      const { error: fnError } = await supabase.functions.invoke(
        "send-service-request",
        { body: payload }
      );

      if (fnError) {
        console.error("Email function error:", fnError);
        // Don't fail the submission if email fails
      }

      // Record successful submission
      recordAttempt();
      
      // Show success message
      toast({
        title: "Success!",
        description: "Your service request has been submitted successfully. We'll connect you with a qualified vendor shortly.",
      });
      
      // Reset form state
      setCity("");
      setServiceCategory("");
      setPriority("");
      setPropertyType("");
      setImages([]);
      setVideos([]);
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Error",
        description: error?.message || "An unexpected error occurred! Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Request Professional Service</h1>
            <p className="text-xl text-muted-foreground">
              Submit your repair request and get connected with qualified vendors in your area
            </p>
          </div>

          <div className="bg-card border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-2">Service Request Form</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Please provide detailed information to help us match you with the right vendor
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Primary Phone *</Label>
                  <Input id="phone" name="phone" type="tel" required />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Property Address *</Label>
                <Input id="address" name="address" placeholder="Street address" required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <Label htmlFor="description">Detailed Description of Issue *</Label>
                <Textarea
                  id="description"
                  name="description"
                  required
                  placeholder="Please provide a detailed description of the repair needed, including any relevant information about the problem, location in your home, and any attempts you've made to fix it..."
                  rows={6}
                  maxLength={2000}
                  className={errors.description ? "border-destructive" : ""}
                />
                {errors.description && <p className="text-sm text-destructive mt-1">{errors.description}</p>}
              </div>

              <div>
                <Label htmlFor="preferredDate">Preferred Service Date</Label>
                <Input id="preferredDate" name="preferredDate" type="date" />
              </div>

              <div>
                <Label htmlFor="images">Upload Images (JPG, PNG, PDF - Max 2MB each, up to 3 files)</Label>
                <div className="space-y-2">
                  <Input
                    id="images"
                    type="file"
                    accept="image/jpeg,image/png,application/pdf"
                    multiple
                    onChange={handleImageChange}
                    disabled={images.length >= 3}
                    className="cursor-pointer"
                  />
                  {images.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {images.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
                          <Upload className="h-4 w-4" />
                          <span className="text-sm">{file.name}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeImage(index)}
                            className="h-auto p-0 hover:bg-transparent"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {images.length}/3 images uploaded
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="videos">Upload Videos (MP4, MOV - Max 4MB each, up to 2 files)</Label>
                <div className="space-y-2">
                  <Input
                    id="videos"
                    type="file"
                    accept="video/mp4,video/quicktime"
                    multiple
                    onChange={handleVideoChange}
                    disabled={videos.length >= 2}
                    className="cursor-pointer"
                  />
                  {videos.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {videos.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md">
                          <Upload className="h-4 w-4" />
                          <span className="text-sm">{file.name}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeVideo(index)}
                            className="h-auto p-0 hover:bg-transparent"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {videos.length}/2 videos uploaded
                  </p>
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
        </div>
      </div>
    </div>
  );
};
