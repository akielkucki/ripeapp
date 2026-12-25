"use server";

import { bases } from "@/lib/bases";
import { goals, plans } from "@/lib/site";

export type SignupState = {
  status: "idle" | "error" | "done";
  message?: string;
  name?: string;
  email?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitSignup(
  _previous: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const lead = {
    goal: text(formData, "goal", 40),
    base: text(formData, "base", 40),
    plan: text(formData, "plan", 40),
    age: text(formData, "age", 20),
    name: text(formData, "name", 80),
    email: text(formData, "email", 200),
    guardianEmail: text(formData, "guardianEmail", 200),
    notes: text(formData, "notes", 2000),
  };

  if (
    !goals.some((goal) => goal.id === lead.goal) ||
    !bases.some((base) => base.id === lead.base) ||
    !plans.some((plan) => plan.id === lead.plan)
  ) {
    return {
      status: "error",
      message: "Go back and pick a goal, a meal base and a plan.",
    };
  }
  if (!lead.name) return { status: "error", message: "Add your first name." };
  if (!["under-18", "18-24", "25-plus"].includes(lead.age)) {
    return { status: "error", message: "Choose your age range." };
  }
  if (!EMAIL.test(lead.email)) {
    return {
      status: "error",
      message:
        "Check your email address. It should look like name@example.com.",
    };
  }
  if (lead.age === "under-18" && !EMAIL.test(lead.guardianEmail)) {
    return {
      status: "error",
      message: "Add a parent or guardian's email so we can include them.",
    };
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "development") {
      console.log(
        "LEAD_WEBHOOK_URL is not set. This sign-up was not saved:",
        lead,
      );
      return { status: "done", name: lead.name, email: lead.email };
    }
    console.error("LEAD_WEBHOOK_URL is not set, so sign-ups can't be saved.");
    return {
      status: "error",
      message: "We couldn't save that. Try again in a few minutes.",
    };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook answered ${response.status}`);
  } catch (error) {
    console.error("Sign-up webhook failed:", error);
    return {
      status: "error",
      message: "We couldn't save that. Try again in a few minutes.",
    };
  }

  return { status: "done", name: lead.name, email: lead.email };
}
