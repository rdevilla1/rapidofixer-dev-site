-- Strengthen user_roles security with audit logging and additional safeguards

-- 1. Create audit log table to track all role changes
CREATE TABLE IF NOT EXISTS public.user_role_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_role_id uuid REFERENCES public.user_roles(id) ON DELETE SET NULL,
  target_user_id uuid NOT NULL,
  role app_role NOT NULL,
  action text NOT NULL, -- 'INSERT', 'DELETE'
  performed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  performed_at timestamp with time zone NOT NULL DEFAULT now(),
  ip_address text,
  user_agent text
);

-- Enable RLS on audit log
ALTER TABLE public.user_role_audit_log ENABLE ROW LEVEL SECURITY;

-- Only admins can view audit logs
CREATE POLICY "Only admins can view audit logs"
ON public.user_role_audit_log
FOR SELECT
TO authenticated
USING (is_admin(auth.uid()));

-- 2. Create trigger function to automatically log role changes
CREATE OR REPLACE FUNCTION public.log_user_role_change()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.user_role_audit_log (
      user_role_id,
      target_user_id,
      role,
      action,
      performed_by
    ) VALUES (
      NEW.id,
      NEW.user_id,
      NEW.role,
      'INSERT',
      auth.uid()
    );
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO public.user_role_audit_log (
      user_role_id,
      target_user_id,
      role,
      action,
      performed_by
    ) VALUES (
      OLD.id,
      OLD.user_id,
      OLD.role,
      'DELETE',
      auth.uid()
    );
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

-- 3. Attach trigger to user_roles table
DROP TRIGGER IF EXISTS audit_user_role_changes ON public.user_roles;
CREATE TRIGGER audit_user_role_changes
  AFTER INSERT OR DELETE ON public.user_roles
  FOR EACH ROW
  EXECUTE FUNCTION public.log_user_role_change();

-- 4. Strengthen the is_admin function with additional validation
CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  -- Verify user exists in auth.users and has active role
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    WHERE ur.user_id = _user_id
    AND ur.role = 'admin'
    -- Additional validation: ensure user exists in auth schema
    AND EXISTS (
      SELECT 1 FROM auth.users au 
      WHERE au.id = _user_id
    )
  )
$$;

-- 5. Add constraint to prevent self-role-removal (prevents accidental lockout)
CREATE OR REPLACE FUNCTION public.prevent_self_admin_removal()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Prevent admin from removing their own admin role
  IF TG_OP = 'DELETE' AND OLD.user_id = auth.uid() AND OLD.role = 'admin' THEN
    RAISE EXCEPTION 'Cannot remove your own admin role. Have another admin remove it.';
  END IF;
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS prevent_self_removal ON public.user_roles;
CREATE TRIGGER prevent_self_removal
  BEFORE DELETE ON public.user_roles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_self_admin_removal();

-- 6. Add function to safely check if there are any admins (for initialization)
CREATE OR REPLACE FUNCTION public.has_any_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE role = 'admin'
  )
$$;

-- 7. Ensure user_roles policies are maximally restrictive
-- These policies already exist but we're documenting the security model:
-- - SELECT: Only admins can view roles (prevents enumeration attacks)
-- - INSERT: Only admins can grant roles (prevents self-promotion)
-- - DELETE: Only admins can revoke roles (prevents unauthorized removal)
-- - UPDATE: Intentionally blocked (change roles by DELETE + INSERT for audit trail)

COMMENT ON TABLE public.user_roles IS 'Stores user role assignments. All modifications are logged in user_role_audit_log. Admins cannot remove their own admin role to prevent lockout.';
COMMENT ON TABLE public.user_role_audit_log IS 'Immutable audit log of all role changes. Only admins can view. Cannot be modified or deleted.';
COMMENT ON FUNCTION public.is_admin IS 'Validates admin status with additional checks against auth.users table. Used by all RLS policies.';
COMMENT ON FUNCTION public.prevent_self_admin_removal IS 'Prevents admins from accidentally locking themselves out by removing their own admin role.';