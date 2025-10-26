-- Add database-level security constraints and monitoring

-- Add email format validation constraints
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_email_format 
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER TABLE public.service_requests
  ADD CONSTRAINT service_requests_email_format 
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

ALTER TABLE public.vendor_applications
  ADD CONSTRAINT vendor_applications_email_format 
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Add length constraints for better data protection
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_name_length CHECK (char_length(name) <= 100),
  ADD CONSTRAINT contact_message_length CHECK (char_length(message) <= 2000),
  ADD CONSTRAINT contact_subject_length CHECK (char_length(subject) <= 100);

ALTER TABLE public.service_requests
  ADD CONSTRAINT service_first_name_length CHECK (char_length(first_name) <= 50),
  ADD CONSTRAINT service_last_name_length CHECK (char_length(last_name) <= 50),
  ADD CONSTRAINT service_description_length CHECK (char_length(description) <= 2000),
  ADD CONSTRAINT service_address_length CHECK (char_length(address) <= 200);

ALTER TABLE public.vendor_applications
  ADD CONSTRAINT vendor_business_name_length CHECK (char_length(business_name) <= 100),
  ADD CONSTRAINT vendor_contact_name_length CHECK (char_length(contact_name) <= 100),
  ADD CONSTRAINT vendor_license_length CHECK (char_length(license_number) <= 50);

-- Add indexes for better query performance and monitoring
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at 
  ON public.contact_submissions(created_at DESC);
  
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email 
  ON public.contact_submissions(email);

CREATE INDEX IF NOT EXISTS idx_service_requests_created_at 
  ON public.service_requests(created_at DESC);
  
CREATE INDEX IF NOT EXISTS idx_service_requests_email 
  ON public.service_requests(email);

CREATE INDEX IF NOT EXISTS idx_vendor_applications_created_at 
  ON public.vendor_applications(created_at DESC);
  
CREATE INDEX IF NOT EXISTS idx_vendor_applications_email 
  ON public.vendor_applications(email);

-- Add function to detect rapid submissions (for monitoring)
CREATE OR REPLACE FUNCTION public.check_submission_rate()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  recent_count integer;
BEGIN
  -- Check for more than 3 submissions from same email in last hour
  SELECT COUNT(*) INTO recent_count
  FROM (
    SELECT email FROM public.contact_submissions 
    WHERE email = NEW.email AND created_at > NOW() - INTERVAL '1 hour'
    UNION ALL
    SELECT email FROM public.service_requests 
    WHERE email = NEW.email AND created_at > NOW() - INTERVAL '1 hour'
    UNION ALL
    SELECT email FROM public.vendor_applications 
    WHERE email = NEW.email AND created_at > NOW() - INTERVAL '1 hour'
  ) AS all_submissions;

  -- Log suspicious activity (you can add custom logging here)
  IF recent_count > 5 THEN
    RAISE NOTICE 'High submission rate detected for email: %', NEW.email;
  END IF;

  RETURN NEW;
END;
$$;

-- Add triggers to monitor submission rates
CREATE TRIGGER monitor_contact_submission_rate
  BEFORE INSERT ON public.contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION public.check_submission_rate();

CREATE TRIGGER monitor_service_request_rate
  BEFORE INSERT ON public.service_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.check_submission_rate();

CREATE TRIGGER monitor_vendor_application_rate
  BEFORE INSERT ON public.vendor_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.check_submission_rate();