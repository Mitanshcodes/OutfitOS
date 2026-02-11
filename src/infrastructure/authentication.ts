import { dbClient } from './database'

class AuthenticationManager {
  async registerUser(email: string, password: string, fullName: string) {
    const { data: authData, error: authError } = await dbClient.auth.signUp({
      email,
      password,
    })

    if (authError) throw authError

    if (authData.user) {
      const { error: profileError } = await dbClient
        .from('profiles')
        .insert({
          id: authData.user.id,
          email,
          full_name: fullName,
        })

      if (profileError) throw profileError
    }

    return authData
  }

  async loginUser(email: string, password: string) {
    const { data, error } = await dbClient.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    return data
  }

  async logoutUser() {
    const { error } = await dbClient.auth.signOut()
    if (error) throw error
  }

  async getCurrentUser() {
    const { data: { user } } = await dbClient.auth.getUser()
    return user
  }

  onAuthChange(callback: (event: string, session: any) => void) {
    return dbClient.auth.onAuthStateChange(callback)
  }
}

export const authManager = new AuthenticationManager()
