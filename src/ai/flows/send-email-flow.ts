'use server';
/**
 * @fileOverview A flow for sending emails using Resend.
 *
 * - sendEmail - A function that sends an email.
 * - SendEmailInput - The input type for the sendEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { Resend } from 'resend';

const SendEmailInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  fromEmail: z.string().email().describe('The email address of the sender.'),
  message: z.string().describe('The content of the message.'),
});
export type SendEmailInput = z.infer<typeof SendEmailInputSchema>;

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmailFlow = ai.defineFlow(
  {
    name: 'sendEmailFlow',
    inputSchema: SendEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    const MY_EMAIL = 'arielberongan28@gmail.com';

    try {
      const { data, error } = await resend.emails.send({
        from: 'Contact Form <onboarding@resend.dev>',
        to: MY_EMAIL,
        subject: `New message from ${input.name} (${input.fromEmail})`,
        text: input.message,
      });

      if (error) {
        console.error('Resend API Error:', error);
        throw new Error(`Failed to send email: ${error.message}`);
      }
    } catch (error) {
      console.error('Error sending email with Resend:', error);
      // Re-throw the error to be caught by the server action
      throw new Error('Failed to send email. Please check server logs for details.');
    }
  }
);

export async function sendEmail(input: SendEmailInput): Promise<void> {
  await sendEmailFlow(input);
}
