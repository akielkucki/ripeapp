import { plans } from "@/lib/site";
import { photos } from "@/lib/photos";
import { ButtonLink } from "./button";
import { Plate } from "./plate";
import { Roll } from "./roll";
import { Tick } from "./tick";

function Features({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-9 space-y-3.5">
      {items.map((item, index) => (
        <li key={item} className="flex gap-3.5">
          <Tick order={index} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Plans() {
  const [starter, dedicated, custom] = plans;

  return (
    <section id="plans" className="sheet bg-cream">
      <div className="wrap">
        <h2 className="display display-lg max-w-[12ch]">
          Pick how much help you want
        </h2>

        <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[5fr_7fr]">
          <article className="flex flex-col rounded-panel bg-butter p-8 sm:p-11">
            <h3 className="display text-5xl">{starter.name}</h3>
            {starter.price && (
              <p className="mt-4 text-2xl font-medium">{starter.price}</p>
            )}
            <p className="mt-5 text-xl">{starter.pitch}</p>
            <Features items={starter.features} />
            <div className="mt-auto pt-12">
              <ButtonLink href="/get-started?plan=starter" look="cocoa">
                Get Started
              </ButtonLink>
            </div>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-panel bg-orange p-8 sm:p-11 lg:min-h-[38rem]">
            <h3 className="display text-5xl text-cream sm:text-7xl">
              {dedicated.name}
            </h3>
            {dedicated.price && (
              <p className="mt-4 text-2xl font-medium">{dedicated.price}</p>
            )}
            <p className="mt-5 max-w-[25rem] text-xl">{dedicated.pitch}</p>
            <div className="max-w-[23rem]">
              <Features items={dedicated.features} />
            </div>
            <div className="mt-auto pt-12">
              <ButtonLink href="/get-started?plan=dedicated" look="cream">
                Get Started
              </ButtonLink>
            </div>
            <Roll className="mt-12 -mr-24 -mb-28 w-72 self-end sm:absolute sm:-right-24 sm:-bottom-24 sm:m-0 sm:w-80 lg:-right-32 lg:-bottom-28 lg:w-[27rem]">
              <Plate
                src={photos.bowl}
                alt="Bowl with seared protein, eggs, edamame, corn and red cabbage"
                sizes="(min-width: 64rem) 27rem, 70vw"
              />
            </Roll>
          </article>
        </div>

        <article className="mt-6 flex flex-col gap-8 rounded-panel bg-peach p-8 sm:p-11 lg:flex-row lg:items-center lg:gap-14">
          <h3 className="display text-5xl">{custom.name}</h3>
          <p className="max-w-[38rem] text-xl lg:flex-1">{custom.pitch}</p>
          <ButtonLink
            href="/get-started?plan=custom"
            look="cocoa"
            className="self-start lg:ml-auto lg:self-auto"
          >
            Reach out
          </ButtonLink>
        </article>
      </div>
    </section>
  );
}
