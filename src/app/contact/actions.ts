'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  subject: z.string().min(3, { message: 'Subject must be at least 3 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type FormState = {
  message: string;
  success: boolean;
};

export async function submitInquiry(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields and try again.',
      success: false,
    };
  }
  
  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log the data to the console.
  console.log('New inquiry received:');
  console.log(validatedFields.data);

  return {
    message: 'Thank you for your inquiry! We will get back to you soon.',
    success: true,
  };
}
