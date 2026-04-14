-- Create property_inquiries table
CREATE TABLE IF NOT EXISTS public.property_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES public.properties(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Add updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_property_inquiries_updated_at
    BEFORE UPDATE ON public.property_inquiries
    FOR EACH ROW
    EXECUTE PROCEDURE update_updated_at_column();

-- Enable RLS
ALTER TABLE public.property_inquiries ENABLE ROW LEVEL SECURITY;

-- Create policy for users to insert their own inquiries (or anonymous if user_id is null)
CREATE POLICY "Allow users to insert their own inquiries" ON public.property_inquiries
    FOR INSERT WITH CHECK (
        auth.uid() = user_id OR user_id IS NULL
    );

-- Create policy for users to read their own inquiries
CREATE POLICY "Allow users to read their own inquiries" ON public.property_inquiries
    FOR SELECT USING (
        auth.uid() = user_id
    );

-- If you want an admin policy to read all
-- CREATE POLICY "Allow admin to read all" ON public.property_inquiries FOR SELECT USING (true);
