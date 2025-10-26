-- Strengthen user_roles security with audit logging and additional safeguards

-- 1. Create audit log table to track all role changes (if not exists)
CREATE TABLE IF NOT EXISTS public.user_role_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_role_id uuid REFERENCES public.user_roles(id) ON DELETE SET NULL,
  target_user_id uuid NOT NULL,
  role app_role NOT NULL,
  action text NOT NULL,
  performed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  performed_at timestamp with time zone NOT NULL DEFAULT now(),
  ip_address text,
  user_agent text
);

-- Enable RLS on audit log
ALTER TABLE public.user_role_audit_log ENABLE ROW LEVEL SECURITY;

-- Drop and recreate policy to ensure it's correct
DROP POLICY IF EXISTS "Only admins can view audit logs" ON public.user_role_audit_log;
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
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    WHERE ur.user_id = _user_id
    AND ur.role = 'admin'
    AND EXISTS (
      SELECT 1 FROM auth.users au 
      WHERE au.id = _user_id
    )
  )
$$;

-- 5. Add constraint to prevent self-role-removal
CREATE OR REPLACE FUNCTION public.prevent_self_admin_removal()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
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

-- 6. Add helper function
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