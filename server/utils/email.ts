// server/utils/email.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(opts: { to: string, subject: string, text: string }) {
  await resend.emails.send({
    from: 'NuxtApp <' + process.env.EMAIL_FROM + '>',
    ...opts,
  })
}