"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { addJobApplication } from "../utils/addJobUtils";
import { revalidatePath } from "next/cache";

type JobInput = Omit<Parameters<typeof addJobApplication>[0], "userId">;

export async function createJobAction(data: JobInput) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("You must be signed in to add a job.");
  }

  if (!data.title.trim() || !data.applyDate) {
    throw new Error("Job title and application date are required.");
  }

  await addJobApplication({
    ...data,
    userId: session.user.id,
  });

  // Reloads the table without reloading page.
  revalidatePath("/dashboard")
  
}