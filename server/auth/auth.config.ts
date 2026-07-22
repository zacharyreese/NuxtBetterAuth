import { defineServerAuth } from '@onmax/nuxt-better-auth/config'
import { APIError } from 'better-auth/api'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from '../database/schema'
import { sendEmail } from '../utils/email'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is not set')
}

const db = drizzle(databaseUrl, { schema })

export default defineServerAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  
  emailAndPassword: { enabled: true, requireEmailVerification: true },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    expiresIn: 3600, // 1 hour
    sendVerificationEmail: async ({ user, url, token }, request) => {
      void sendEmail({
        to: user.email,
        subject: 'Verify your email address',
        text: `Click the link to verify your email: ${url}`
      })
    }
  },

  // Database operations
  databaseHooks: {
    user: {
      update: {
        before: async (data) => {
          if (data.name === undefined) {
            return { data }
          }
          const name = data.name.trim()

          if (name.length < 3) {
            throw new APIError('BAD_REQUEST', {
              message: 'Name must contain at least 3 characters.'
            })
          }

          if (name.length > 50) {
            throw new APIError('BAD_REQUEST', {
              message: 'Name must contain less than 50 characters.'
            })
          }
          
          return { data: { ...data, name } }
        }
      }
    }
  },
})

