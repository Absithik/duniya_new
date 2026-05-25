"use server";

import { getInquiries, updateInquiryStatus, deleteInquiry } from "@/lib/db";
import { Inquiry } from "@/types";
import { revalidatePath } from "next/cache";

export async function fetchAllInquiries(): Promise<Inquiry[]> {
  try {
    return await getInquiries();
  } catch (error) {
    console.error("Failed to fetch admin inquiries:", error);
    return [];
  }
}

export async function updateStatus(id: string, status: "New" | "Contacted" | "Enrolled"): Promise<boolean> {
  try {
    const success = await updateInquiryStatus(id, status);
    if (success) {
      revalidatePath("/admin/dashboard");
    }
    return success;
  } catch (error) {
    console.error("Failed to update status:", error);
    return false;
  }
}

export async function removeInquiry(id: string): Promise<boolean> {
  try {
    const success = await deleteInquiry(id);
    if (success) {
      revalidatePath("/admin/dashboard");
    }
    return success;
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return false;
  }
}
