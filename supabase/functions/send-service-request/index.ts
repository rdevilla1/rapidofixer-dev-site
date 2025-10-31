import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SendServiceRequestRequest {
  toEmail: string;
  serviceData: {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    zip_code: string;
    service_category: string;
    priority: string;
    property_type: string | null;
    description: string;
    preferred_date: string | null;
    created_at: string;
    image_urls?: string[];
    video_urls?: string[];
  };
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { toEmail, serviceData }: SendServiceRequestRequest = await req.json();

    console.log("Sending service request to:", toEmail);

    const emailResponse = await resend.emails.send({
      from: "Rapido Fixer <onboarding@resend.dev>",
      to: [toEmail, "rexdevilla@gmail.com", "info@rapidofixer.com"],
      subject: `New Service Request: ${serviceData.service_category}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #f97316; padding-bottom: 10px;">
            New Service Request
          </h2>
          
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #f97316; margin-top: 0;">Customer Information</h3>
            <p><strong>Name:</strong> ${serviceData.first_name} ${serviceData.last_name}</p>
            <p><strong>Email:</strong> <a href="mailto:${serviceData.email}">${serviceData.email}</a></p>
            <p><strong>Phone:</strong> ${serviceData.phone}</p>
            <p><strong>Address:</strong> ${serviceData.address}, ${serviceData.city}, ${serviceData.zip_code}</p>
          </div>
          
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #f97316; margin-top: 0;">Service Details</h3>
            <p><strong>Service Category:</strong> ${serviceData.service_category}</p>
            <p><strong>Priority:</strong> ${serviceData.priority}</p>
            ${serviceData.property_type ? `<p><strong>Property Type:</strong> ${serviceData.property_type}</p>` : ''}
            ${serviceData.preferred_date ? `<p><strong>Preferred Date:</strong> ${serviceData.preferred_date}</p>` : ''}
            <p><strong>Date Submitted:</strong> ${new Date(serviceData.created_at).toLocaleString()}</p>
          </div>
          
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Description</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${serviceData.description}</p>
          </div>
          
          ${serviceData.image_urls && serviceData.image_urls.length > 0 ? `
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Attached Images (${serviceData.image_urls.length})</h3>
            ${serviceData.image_urls.map((url, idx) => `<p><a href="${url}">Image ${idx + 1}</a></p>`).join('')}
          </div>
          ` : ''}
          
          ${serviceData.video_urls && serviceData.video_urls.length > 0 ? `
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Attached Videos (${serviceData.video_urls.length})</h3>
            ${serviceData.video_urls.map((url, idx) => `<p><a href="${url}">Video ${idx + 1}</a></p>`).join('')}
          </div>
          ` : ''}
          
          <div style="margin-top: 20px; padding: 15px; background-color: #fff3e0; border-radius: 8px;">
            <p style="margin: 0; color: #666; font-size: 14px;">
              This is an automated message from Rapido Fixer Admin Panel.
            </p>
          </div>
        </div>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-service-request function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
