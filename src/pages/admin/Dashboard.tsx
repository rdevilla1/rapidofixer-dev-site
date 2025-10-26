import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Users, Wrench, Phone, Mail } from "lucide-react";

interface DashboardStats {
  reviews: { total: number; new: number };
  vendors: { total: number; new: number };
  serviceRequests: { total: number; new: number };
  callBackRequests: { total: number; new: number };
  contactSubmissions: { total: number; new: number };
}

export const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    reviews: { total: 0, new: 0 },
    vendors: { total: 0, new: 0 },
    serviceRequests: { total: 0, new: 0 },
    callBackRequests: { total: 0, new: 0 },
    contactSubmissions: { total: 0, new: 0 },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/login");
        return;
      }

      // Check if user is admin
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .single();

      if (!roles) {
        navigate("/");
        return;
      }

      fetchStats();
    };

    checkAuth();
  }, [navigate]);

  const fetchStats = async () => {
    const [reviewsData, vendorsData, requestsData, callBackData, contactData] = await Promise.all([
      supabase.from("reviews").select("*", { count: "exact" }),
      supabase.from("vendor_applications").select("*", { count: "exact" }),
      supabase.from("service_requests").select("*", { count: "exact" }),
      supabase.from("call_back_requests").select("*", { count: "exact" }),
      supabase.from("contact_submissions").select("*", { count: "exact" }),
    ]);

    const [newReviews, newVendors, newRequests, newCallBacks, newContacts] = await Promise.all([
      supabase.from("reviews").select("*", { count: "exact" }).eq("status", "pending"),
      supabase.from("vendor_applications").select("*", { count: "exact" }).eq("status", "pending"),
      supabase.from("service_requests").select("*", { count: "exact" }).eq("status", "pending"),
      supabase.from("call_back_requests").select("*", { count: "exact" }).eq("status", "pending"),
      supabase.from("contact_submissions").select("*", { count: "exact" }).eq("status", "new"),
    ]);

    setStats({
      reviews: { total: reviewsData.count || 0, new: newReviews.count || 0 },
      vendors: { total: vendorsData.count || 0, new: newVendors.count || 0 },
      serviceRequests: { total: requestsData.count || 0, new: newRequests.count || 0 },
      callBackRequests: { total: callBackData.count || 0, new: newCallBacks.count || 0 },
      contactSubmissions: { total: contactData.count || 0, new: newContacts.count || 0 },
    });

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/admin/call-back-requests")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Call Back Requests</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.callBackRequests.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.callBackRequests.new} pending
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/admin/reviews")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.reviews.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.reviews.new} pending approval
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/admin/vendors")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.vendors.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.vendors.new} new applications
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/admin/service-requests")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Service Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.serviceRequests.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.serviceRequests.new} pending
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/admin/contact-submissions")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contact Submissions</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.contactSubmissions.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.contactSubmissions.new} new
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
};