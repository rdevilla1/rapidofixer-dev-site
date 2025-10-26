-- Create call_back_requests table
CREATE TABLE public.call_back_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  service_category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.call_back_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for call_back_requests
CREATE POLICY "Anyone can submit call back requests" 
ON public.call_back_requests 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Admins can view all call back requests" 
ON public.call_back_requests 
FOR SELECT 
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update call back requests" 
ON public.call_back_requests 
FOR UPDATE 
USING (is_admin(auth.uid()));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_call_back_requests_updated_at
BEFORE UPDATE ON public.call_back_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add rate limiting trigger
CREATE TRIGGER check_call_back_request_rate
BEFORE INSERT ON public.call_back_requests
FOR EACH ROW
EXECUTE FUNCTION public.check_submission_rate();