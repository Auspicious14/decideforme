"use server";

import { generateDecisionPlan } from "@/lib/ai";
import { DecisionPlan } from "@/lib/types";

export async function processInput(formData: FormData) {
  const input = formData.get("input") as string;
  if (!input || input.trim().length === 0) {
    throw new Error("Input is required");
  }

  try {
    const result = await generateDecisionPlan(input);
    return { success: true, data: result };
  } catch (error: any) {
    console.error("Action error:", error);
    return {
      success: false,
      error: error.message || "Failed to generate plan",
    };
  }
}
