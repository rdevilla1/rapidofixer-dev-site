import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Check, X, Calendar, Mail, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ServiceRequest {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  service_category: string;
  priority: string;
  description: string;
  status: string;
  preferred_date: string | null;
  created_at: string;
  image_urls: string[] | null;
  video_urls: string[] | null;
}

export const AdminServiceRequests = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/login");
        return;
      }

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

      fetchRequests();
    };

    checkAuth();
  }, [navigate]);

  const fetchRequests = async () => {
    const { data, error } = await supabase
      .from("service_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setRequests(data);
    }
    setLoading(false);
  };

  const updateRequestStatus = async (id: string, status: "approved" | "pending" | "rejected" | "rescheduled") => {
    const { error } = await supabase
      .from("service_requests")
      .update({ status })
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update request status",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: `Request ${status}`,
      });
      fetchRequests();
    }
  };

  const deleteRequest = async (id: string) => {
    const { error } = await supabase
      .from("service_requests")
      .delete()
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete request",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success",
      description: "Request deleted successfully",
    });

    fetchRequests();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "rejected":
        return "bg-red-500";
      case "rescheduled":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading service requests...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Manage Service Requests</h1>
          <Button onClick={() => navigate("/admin/dashboard")} variant="outline">
            Back to Dashboard
          </Button>
        </div>

        <div className="space-y-4">
          {requests.map((request) => (
            <Card key={request.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{request.first_name} {request.last_name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{request.city}</p>
                  </div>
                  <Badge className={getStatusColor(request.status)}>
                    {request.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">{request.email}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">{request.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Service</p>
                    <p className="text-sm text-muted-foreground">{request.service_category}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Priority</p>
                    <p className="text-sm text-muted-foreground">{request.priority}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-muted-foreground">{request.address}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Preferred Date</p>
                    <p className="text-sm text-muted-foreground">
                      {request.preferred_date ? new Date(request.preferred_date).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-medium mb-1">Description</p>
                  <p className="text-sm text-muted-foreground">{request.description}</p>
                </div>
                
                {request.image_urls && request.image_urls.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Attached Images ({request.image_urls.length})</p>
                    <div className="flex gap-2 flex-wrap">
                      {request.image_urls.map((url, index) => (
                        <a 
                          key={index} 
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline"
                        >
                          Image {index + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                {request.video_urls && request.video_urls.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Attached Videos ({request.video_urls.length})</p>
                    <div className="flex gap-2 flex-wrap">
                      {request.video_urls.map((url, index) => (
                        <a 
                          key={index} 
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline"
                        >
                          Video {index + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                <p className="text-xs text-muted-foreground mb-4">
                  Submitted: {new Date(request.created_at).toLocaleDateString()}
                </p>
                <div className="flex gap-2">
                  {request.status !== "approved" && (
                    <Button
                      size="sm"
                      onClick={() => updateRequestStatus(request.id, "approved")}
                    >
                      <Check className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                  )}
                  {request.status !== "rejected" && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => updateRequestStatus(request.id, "rejected")}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  )}
                  {request.status !== "rescheduled" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateRequestStatus(request.id, "rescheduled")}
                    >
                      <Calendar className="h-4 w-4 mr-1" />
                      Reschedule
                    </Button>
                  )}
                  <Button size="sm" variant="secondary">
                    <Mail className="h-4 w-4 mr-1" />
                    Contact
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="hover:bg-destructive hover:text-white hover:border-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete the service request from {request.first_name} {request.last_name}.
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteRequest(request.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};