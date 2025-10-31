import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface SendCallbackRequestRequest {
  toEmail: string;
  callbackData: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    city: string;
    zip_code: string;
    service_category: string;
    created_at: string;
  };
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { toEmail, callbackData }: SendCallbackRequestRequest = await req.json();

    console.log("Sending callback request to:", toEmail);

    const emailResponse = await resend.emails.send({
      from: "Rapido Fixer <onboarding@resend.dev>",
      to: [toEmail, "rexdevilla@gmail.com", "info@rapidofixer.com"],
      subject: `New Call Back Request: ${callbackData.service_category}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #f97316; padding-bottom: 10px;">
            New Call Back Request
          </h2>
          
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #f97316; margin-top: 0;">Customer Information</h3>
            <p><strong>Name:</strong> ${callbackData.first_name} ${callbackData.last_name}</p>
            <p><strong>Email:</strong> <a href="mailto:${callbackData.email}">${callbackData.email}</a></p>
            <p><strong>Phone:</strong> ${callbackData.phone}</p>
            <p><strong>Location:</strong> ${callbackData.city}, ${callbackData.zip_code}</p>
            <p><strong>Date:</strong> ${new Date(callbackData.created_at).toLocaleString()}</p>
          </div>
          
          <div style="background-color: #fff; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h3 style="color: #333; margin-top: 0;">Service Details</h3>
            <p><strong>Service Category:</strong> ${callbackData.service_category}</p>
          </div>
          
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
    console.error("Error in send-callback-request function:", error);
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
