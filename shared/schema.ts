import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  role: z.enum(["student", "faculty"]),
  name: z.string(),
});

export const studentSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  dropoutProbability: z.number().min(0).max(100),
  riskLevel: z.enum(["high", "medium", "low"]),
  reasons: z.array(z.string()),
  attendance: z.record(z.string(), z.number()),
  grades: z.record(z.string(), z.number()),
  gpa: z.number(),
  communityServiceHours: z.number(),
});

export const counsellingSessionSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  facultyId: z.string(),
  date: z.string(),
  time: z.string(),
  type: z.enum(["academic", "career", "personal", "financial"]),
  priority: z.enum(["urgent", "moderate", "routine"]),
  notes: z.string().optional(),
});

export const mentalHealthResponseSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  mood: z.enum(["excellent", "good", "neutral", "difficult", "very-difficult"]),
  sleep: z.enum(["very-well", "fairly-well", "poorly", "very-poorly"]),
  stress: z.enum(["very-manageable", "manageable", "challenging", "overwhelming"]),
  resources: z.enum(["yes-immediately", "yes-information", "maybe-later", "no-thanks"]),
  comments: z.string().optional(),
  submittedAt: z.string(),
});

export type User = z.infer<typeof userSchema>;
export type Student = z.infer<typeof studentSchema>;
export type CounsellingSession = z.infer<typeof counsellingSessionSchema>;
export type MentalHealthResponse = z.infer<typeof mentalHealthResponseSchema>;
