"use server";

import { z } from "zod";
import { saveInquiry } from "@/lib/db";

// Validate structure using Zod
const FormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  whatsappNumber: z
    .string()
    .min(10, { message: "WhatsApp number must be at least 10 digits." })
    .max(15, { message: "WhatsApp number must be under 15 digits." })
    .regex(/^[0-9+() -]+$/, { message: "Invalid characters in phone number." }),
  learningGoal: z.string().min(5, { message: "Learning goal details should be descriptive (at least 5 characters)." }),
  programInterest: z.string().min(2, { message: "Please select an educational program." }),
  currentLevel: z.string().min(2, { message: "Please specify your current knowledge level." }),
});

export type ActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  data?: any;
};

export async function submitInquiry(prevState: any, formData: FormData): Promise<ActionResponse> {
  // Extract values
  const name = formData.get("name") as string;
  const whatsappNumber = formData.get("whatsappNumber") as string;
  const learningGoal = formData.get("learningGoal") as string;
  const programInterest = formData.get("programInterest") as string;
  const currentLevel = formData.get("currentLevel") as string;

  // Validate via Zod
  const validation = FormSchema.safeParse({
    name,
    whatsappNumber,
    learningGoal,
    programInterest,
    currentLevel,
  });

  if (!validation.success) {
    const fieldErrors = validation.error.flatten().fieldErrors;
    // Map array errors to plain structures
    const errors: Record<string, string[]> = {};
    (Object.keys(fieldErrors) as Array<keyof typeof fieldErrors>).forEach((key) => {
      errors[key as string] = fieldErrors[key] || [];
    });

    return {
      success: false,
      message: "Form validation failed. Please check the highlighted inputs.",
      errors,
    };
  }

  try {
    // Save to active database (MongoDB / JSON fallback)
    const saved = await saveInquiry(validation.data);

    // Mock Email/SMS logging
    console.log(`[ALERT] New educational inquiry from ${saved.name} (${saved.whatsappNumber}) for ${saved.programInterest}`);

    return {
      success: true,
      message: "Your learning inquiry has been successfully registered. Let us talk on WhatsApp.",
      data: {
        id: saved.id,
        name: saved.name,
        whatsappNumber: saved.whatsappNumber,
        programInterest: saved.programInterest,
      },
    };
  } catch (error: any) {
    console.error("Error submitting inquiry Server Action:", error);
    return {
      success: false,
      message: "An internal server error occurred while processing your request. Please try again.",
    };
  }
}
