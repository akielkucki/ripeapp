const questions = [
  {
    q: "I know nothing about nutrition. Can I still do this?",
    a: "Yes, that's who we write for. Your plan tells you what to eat and when. If a word needs explaining, it's explained right there.",
  },
  {
    q: "Will this clear my skin?",
    a: "It can help. High-sugar diets are linked to breakouts in some people, so your plan leans on steadier meals. Skin has many causes though, and nobody honest can promise you a result.",
  },
  {
    q: "How young is too young to start?",
    a: "Good eating habits help at any age. If you're under 18, sign up with a parent or guardian. Teen plans are about eating enough to grow, never about cutting calories.",
  },
  {
    q: "What if I have an allergy or a medical condition?",
    a: "Choose Custom and tell us about it. If you have a condition or take medication, check with your doctor before you change how you eat.",
  },
  {
    q: "What's the difference between Starter and Dedicated?",
    a: "Starter is a document you follow on your own. Dedicated is a roadmap built for you, with meal timings and a coach.",
  },
];

export function Questions() {
  return (
    <section id="questions" className="sheet bg-peach">
      <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 className="display display-lg max-w-[9ch]">Before you start</h2>
        <div className="space-y-3">
          {questions.map(({ q, a }) => (
            <details
              key={q}
              name="questions"
              className="group rounded-3xl bg-cream"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-3xl px-7 py-6 text-xl font-medium">
                {q}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-7 shrink-0 text-orange-deep transition-transform duration-200 group-open:rotate-45"
                >
                  <path
                    d="M12 4v16M4 12h16"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </summary>
              <p className="max-w-[38rem] px-7 pb-7">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
