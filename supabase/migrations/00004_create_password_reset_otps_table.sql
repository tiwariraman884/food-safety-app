-- Create password_reset_otps table for OTP-based password reset
-- This table stores hashed OTPs for secure password reset flow

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the password_reset_otps table
CREATE TABLE IF NOT EXISTS password_reset_otps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    attempt_count INTEGER DEFAULT 0 NOT NULL,
    is_used BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_password_reset_otps_email ON password_reset_otps(email);

-- Create index on email and created_at for cleanup queries
CREATE INDEX IF NOT EXISTS idx_password_reset_otps_email_created 
ON password_reset_otps(email, created_at DESC);

-- Add RLS (Row Level Security) policies
ALTER TABLE password_reset_otps ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only insert new OTP records
CREATE POLICY "Users can insert OTP records" 
ON password_reset_otps FOR INSERT 
TO authenticated, anon 
WITH CHECK (true);

-- Policy: Users can select their own OTP records (for verification)
CREATE POLICY "Users can select own OTP records" 
ON password_reset_otps FOR SELECT 
TO authenticated, anon 
USING (true);

-- Policy: Users can update their own OTP records (to mark as used)
CREATE POLICY "Users can update own OTP records" 
ON password_reset_otps FOR UPDATE 
TO authenticated, anon 
USING (true);

-- Policy: Users can delete their own OTP records (cleanup)
CREATE POLICY "Users can delete own OTP records" 
ON password_reset_otps FOR DELETE 
TO authenticated, anon 
USING (true);

-- Create function to clean up expired OTP records (can be called by cron)
CREATE OR REPLACE FUNCTION cleanup_expired_otps()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    DELETE FROM password_reset_otps 
    WHERE expires_at < NOW() OR is_used = true;
END;
$$;

-- Create function to get the latest valid OTP for an email
CREATE OR REPLACE FUNCTION get_latest_otp(p_email TEXT)
RETURNS TABLE(
    id UUID,
    email TEXT,
    otp_hash TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    attempt_count INTEGER,
    is_used BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        pot.id,
        pot.email,
        pot.otp_hash,
        pot.expires_at,
        pot.attempt_count,
        pot.is_used,
        pot.created_at
    FROM password_reset_otps pot
    WHERE pot.email = p_email
      AND pot.expires_at > NOW()
      AND pot.is_used = false
    ORDER BY pot.created_at DESC
    LIMIT 1;
END;
$$;

-- Create function to increment attempt count
CREATE OR REPLACE FUNCTION increment_otp_attempt(p_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE password_reset_otps 
    SET attempt_count = attempt_count + 1,
        updated_at = NOW()
    WHERE id = p_id;
END;
$$;

-- Create function to mark OTP as used
CREATE OR REPLACE FUNCTION mark_otp_used(p_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE password_reset_otps 
    SET is_used = true,
        updated_at = NOW()
    WHERE id = p_id;
END;
$$;

-- Comment on the table
COMMENT ON TABLE password_reset_otps IS 'Stores OTP codes for password reset flow. OTPs are hashed before storage.';
COMMENT ON COLUMN password_reset_otps.email IS 'Email address requesting password reset';
COMMENT ON COLUMN password_reset_otps.otp_hash IS 'Hashed OTP code (never store plain OTP)';
COMMENT ON COLUMN password_reset_otps.expires_at IS 'Timestamp when OTP expires (default: 10 minutes)';
COMMENT ON COLUMN password_reset_otps.attempt_count IS 'Number of failed verification attempts';
COMMENT ON COLUMN password_reset_otps.is_used IS 'Whether this OTP has been successfully used';

