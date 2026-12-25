import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Get Started",
  description:
    "Answer four quick questions and we'll point you to the right meal plan.",
};

export default function GetStartedPage() {
  return (
    <main className="min-h-dvh bg-cream pb-24">
      <div className="wrap flex h-24 items-center justify-between">
        <Link
          href="/"
          className="display text-[2rem] leading-none text-orange-deep"
          aria-label={`${site.name}, home`}
        >
          {site.name}
        </Link>
        <Link
          href="/"
          className="font-medium underline-offset-6 hover:underline"
        >
          Back to site
        </Link>
      </div>
      {/* The form reads ?goal, ?base and ?plan, so it waits for the URL. */}
      <Suspense fallback={<div className="min-h-[36rem]" />}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
