import Link from "next/link";
import { BasePicker } from "@/components/base-picker";
import { ButtonLink } from "@/components/button";
import { Closing } from "@/components/closing";
import { HeroPhoto } from "@/components/hero-photo";
import { Plans } from "@/components/plans";
import { Questions } from "@/components/questions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Steps } from "@/components/steps";
import { goals } from "@/lib/site";

function Hero() {
  return (
    <section className="hero relative overflow-clip">
      <div className="wrap relative z-10 pt-36 lg:pt-44">
        <h1 className="display display-xl max-w-[6.1em] text-cream">
          Know what to eat. Look and feel your best.
        </h1>
        <p className="mt-8 max-w-[28rem] text-xl leading-normal font-medium">
          New to nutrition? Start here. Get a simple meal roadmap for clearer
          skin, less bloating and a stronger body, and learn habits while
          you&apos;re young that last for life.
        </p>
        <ButtonLink href="/#meal-bases" look="cream" className="mt-10">
          Get Started
        </ButtonLink>
      </div>

      <HeroPhoto />
    </section>
  );
}

function Goals() {
  return (
    <section id="goals" className="sheet bg-butter">
      <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 className="display display-lg max-w-[9ch] lg:sticky lg:top-32 lg:self-start">
          What would you like to change?
        </h2>
        <div>
          <ul className="divide-y-2 divide-cocoa/15">
            {goals.map((goal) => (
              <li key={goal.id} className="py-9 first:pt-0">
                <Link
                  href={`/get-started?goal=${goal.id}`}
                  className="group block rounded-2xl"
                >
                  <h3 className="display display-md decoration-4 underline-offset-8 group-hover:underline">
                    {goal.name}
                  </h3>
                  <p className="mt-3 max-w-[32rem]">{goal.detail}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[34rem] text-base">
            Food helps, but it isn&apos;t medicine. If acne, stomach trouble or
            a hormone issue won&apos;t let up, see a doctor.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Steps />
        <Goals />
        <BasePicker />
        <Plans />
        <Questions />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
