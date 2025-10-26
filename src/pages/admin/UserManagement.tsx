import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { UserPlus, Trash2, Shield } from "lucide-react";

interface User {
  id: string;
  email: string;
  created_at: string;
  role?: string;
}

export const UserManagement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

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

      fetchUsers();
    };

    checkAuth();
  }, [navigate]);

  const fetchUsers = async () => {
    // Note: Getting all users requires service_role key, which we don't expose to client
    // This is a simplified version showing just the user roles
    const { data: userRoles, error } = await supabase
      .from("user_roles")
      .select("user_id, role");

    if (!error && userRoles) {
      // This is simplified - in production you'd need a backend endpoint to get all users
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCreating(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;

    // This would need to be handled by a backend function with service role key
    toast({
      title: "Note",
      description: "User creation requires backend implementation with service role access",
      variant: "default",
    });

    setCreating(false);
  };

  const makeAdmin = async (userId: string) => {
    const { error } = await supabase
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to grant admin access",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "User granted admin access",
      });
      fetchUsers();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">User Management</h1>
          <Button onClick={() => navigate("/admin/dashboard")} variant="outline">
            Back to Dashboard
          </Button>
        </div>

        <div className="grid gap-6 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Create Admin Account</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateAdmin} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="admin@rapidofixer.com"
                  />
                </div>
                <div>
                  <Label htmlFor="password">Temporary Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={6}
                  />
                </div>
                <Button type="submit" disabled={creating}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  {creating ? "Creating..." : "Create Admin User"}
                </Button>
              </form>
              <p className="text-sm text-muted-foreground mt-4">
                Note: Full user management requires backend implementation with service role access.
                Currently, new users can sign up through the login page, and you can grant them admin access from this panel.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Admin Instructions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">To create your first admin user:</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Go to the login page and create an account using the "Sign Up" tab</li>
                  <li>After signing up, you'll be logged in but won't have admin access yet</li>
                  <li>Access your backend database and run this SQL command:</li>
                </ol>
                <pre className="bg-muted p-4 rounded-lg mt-2 text-xs overflow-x-auto">
{`-- Replace 'your-user-id' with the actual user ID from auth.users
INSERT INTO user_roles (user_id, role)
VALUES ('your-user-id', 'admin');`}
                </pre>
                <p className="text-sm text-muted-foreground mt-2">
                  You can find your user ID in the backend under Authentication → Users
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};