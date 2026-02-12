import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://akqzierlilgxryofnkli.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrcXppZXJsaWxneHJ5b2Zua2xpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5MTk2OTYsImV4cCI6MjA4NjQ5NTY5Nn0.2aPso2hGPgzyGHazZuaVFdk_6gx25ISjKHpY7xFO9ok'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)