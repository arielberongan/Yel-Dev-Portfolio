'use server';

import { sendEmail } from '@/ai/flows/send-email-flow';

interface SendContactEmailState {
  success: boolean;
  message: string;
}

export async function sendContactEmail(
  _prevState: SendContactEmailState | undefined,
  formData: FormData,
): Promise<SendContactEmailState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return {
      success: false,
      message: 'Please fill out all fields.',
    };
  }

  try {
    await sendEmail({ name, fromEmail: email, message });
    
    return {
      success: true,
      message: 'Your message has been sent successfully!',
    };
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      success: false,
      message: 'There was an error sending your message. Please try again later.',
    };
  }
}
