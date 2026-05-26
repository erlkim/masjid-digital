import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
}

export function isSupabaseConfigured() {
  return Boolean(supabaseConfig.url && supabaseConfig.anonKey)
}

export function canUseSupabaseAdmin() {
  return Boolean(supabaseConfig.url && supabaseConfig.serviceRoleKey)
}

export function createSupabaseBrowser() {
  if (!supabaseConfig.url || !supabaseConfig.anonKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi')
  }

  return createClient(supabaseConfig.url, supabaseConfig.anonKey)
}

export function createSupabaseAdmin(): SupabaseClient {
  if (!supabaseConfig.url || !supabaseConfig.serviceRoleKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diisi')
  }

  return createClient(supabaseConfig.url, supabaseConfig.serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}

export function getSupabaseStatus() {
  return {
    url: Boolean(supabaseConfig.url),
    anonKey: Boolean(supabaseConfig.anonKey),
    serviceRoleKey: Boolean(supabaseConfig.serviceRoleKey),
    publicReady: isSupabaseConfigured(),
    adminReady: canUseSupabaseAdmin(),
  }
}
