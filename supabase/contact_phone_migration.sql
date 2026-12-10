-- Add contact_phone and contact_type columns to members table
-- Stores verified local (01XXXXXXXXX) or international WhatsApp (+...) contact numbers for members (especially email-registered paid users)
alter table if exists members add column if not exists contact_phone text not null default '';
alter table if exists members add column if not exists contact_type text not null default '';
