// The addJobUtils.tsx file contains functions related to adding/editing jobs.
import { randomUUID } from "node:crypto";
import { db } from "../../db/db";
import { application } from "../../db/job-schema";

type ApplicationData = Omit<typeof application.$inferInsert, "id">;

export async function addJobApplication(data: ApplicationData) {
    console.log("Adding job application:", data);
  await db.insert(application).values({
    ...data,
    id: randomUUID(),
  });
}