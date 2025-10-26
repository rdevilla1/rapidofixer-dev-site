-- Add admin role for the newly signed up user
-- Replace the user_id with your actual user_id from the auth.users table
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'skazzaz@hotmail.com'
ON CONFLICT (user_id, role) DO NOTHING;