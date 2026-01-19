import { User, LoginCredentials, RegisterCredentials } from '@/types/auth'
import { generateMockJWT } from '../utils'

interface AuthResponse {
  user: User
  token: string
}

interface StoredUser extends User {
  password: string
}

const USERS_STORAGE_KEY = 'registered-users'

function getStoredUsers(): StoredUser[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(USERS_STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

function saveStoredUsers(users: StoredUser[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

function getNextUserId(): number {
  const users = getStoredUsers()
  if (users.length === 0) return 1
  return Math.max(...users.map((u) => u.id)) + 1
}

export async function loginUser(
  credentials: LoginCredentials,
): Promise<AuthResponse> {
  // Check localStorage for registered users
  const storedUsers = getStoredUsers()

  const storedUser = storedUsers.find(
    (u) => u.email.toLowerCase() === credentials.email.toLowerCase(),
  )

  if (storedUser) {
    // Validate password for locally registered users
    if (storedUser.password !== credentials.password) {
      throw new Error('Invalid email or password')
    }

    const { password: _password, ...user } = storedUser
    const token = generateMockJWT(user.id)
    return { user, token }
  }

  // User not found in localStorage
  throw new Error('Invalid email or password')
}

export async function registerUser(
  credentials: RegisterCredentials,
): Promise<AuthResponse> {
  const storedUsers = getStoredUsers()

  // Check if email already exists in localStorage
  const existingUser = storedUsers.find(
    (u) => u.email.toLowerCase() === credentials.email.toLowerCase(),
  )

  if (existingUser) {
    throw new Error('Email already registered')
  }

  // Create new user and store in localStorage
  const newStoredUser: StoredUser = {
    id: getNextUserId(),
    name: credentials.name,
    username: credentials.email.split('@')[0],
    email: credentials.email,
    password: credentials.password,
  }

  storedUsers.push(newStoredUser)
  saveStoredUsers(storedUsers)

  // Return user without password
  const { password: _pwd, ...user } = newStoredUser
  const token = generateMockJWT(user.id)

  return { user, token }
}

