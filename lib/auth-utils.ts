import { supabase } from './supabase'

export async function checkAdminAccess() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (!user || error) {
    console.log('No logged-in user')
    return { isAdmin: false, user: null }
  }

  console.log('Auth user:', user.id, user.email)

  // Try matching by email
  const { data, error: dbError } = await supabase
    .from('users')
    .select('*')
    .eq('email', user.email)
    .single()

  console.log('DB row:', data)
  console.log('DB error:', dbError)

  if (!data || dbError) {
    return { isAdmin: false, user }
  }

  return {
    isAdmin: data.role === 'admin',
    user,
  }
}

export async function getCurrentUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user ?? null
}

export async function signOut() {
  return await supabase.auth.signOut()
}