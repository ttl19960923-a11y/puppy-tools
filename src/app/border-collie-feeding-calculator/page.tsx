import type { Metadata } from "next";
import Link from "next/link";
import BorderCollieFeedingCalculator from "./calculator";
import FAQSchema from "./faq-schema";

export const metadata: Metadata = {
  title: "Border Collie Feeding Calculator | Daily Food Guide",
  description:
    "Use our Border Collie feeding calculator to estimate daily food portions by weight, age, and activity level. Learn about feeding schedules, nutrition, and portion adjustments.",
  alternates: {
    canonical: "/border-collie-feeding-calculator",
  },
};

const faqs = [
  {
    question: "How much should a Border Collie eat per day?",
    answer:
      "Daily portions depend on body weight, age, activity, body condition, and the calorie density of the food. Use the calculator as a starting estimate and check the feeding instructions on your dog's food packaging.",
  },
  {
    question: "Do Border Collie puppies need more food than adults?",
    answer:
      "Growing puppies generally need more calories relative to their body weight than adult dogs. They may also benefit from more frequent meals throughout the day.",
  },
  {
    question: "Do active Border Collies need more food?",
    answer:
      "Highly active or working Border Collies may need additional calories. Adjust portions based on exercise, weight trends, and body condition.",
  },
];

export default function BorderCollieFeedingPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        Border Collie Feeding Calculator
      </h1>

      <p className="mt-5 text-lg leading-8 text-slate-600">
        Border Collies are energetic dogs, and their nutritional needs can
        vary considerably with age, exercise, and training intensity.
        Use the calculator below for an initial daily food estimate,
        then adjust portions using your dog's food label and body condition.
      </p>

      <BorderCollieFeedingCalculator />

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900">
          How Much Should You Feed a Border Collie?
        </h2>

        <p className="mt-4 leading-8 text-slate-700">
          The right amount of food depends on more than breed alone.
          A growing puppy, a moderately active adult, and a working
          Border Collie can have very different energy requirements.
          Food calorie density also matters: two foods with the same
          weight may provide different amounts of energy.
        </p>

        <p className="mt-4 leading-8 text-slate-700">
          Check the calories listed on your dog's food packaging.
          Monitor body condition and weight over time, and make gradual
          adjustments rather than relying on a single fixed portion.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Border Collie Feeding Schedule
        </h2>

        <p className="mt-4 leading-8 text-slate-700">
          Puppies often need several smaller meals per day, while many
          healthy adult dogs do well with two meals. The appropriate
          schedule depends on age, individual needs, and veterinary advice.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Frequently Asked Questions
        </h2>

        <div className="mt-6 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-lg font-semibold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-2 leading-7 text-slate-700">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Related Dog Feeding Tools
        </h2>

        <div className="mt-5 flex flex-col gap-3">
          <Link
            href="/dog-feeding-calculator"
            className="text-blue-700 hover:underline"
          >
            Dog Feeding Calculator
          </Link>

          <Link
            href="/dog-calorie-calculator"
            className="text-blue-700 hover:underline"
          >
            Dog Calorie Calculator
          </Link>

          <Link
            href="/puppy-feeding-calculator"
            className="text-blue-700 hover:underline"
          >
            Puppy Feeding Calculator
          </Link>
        </div>
      </section>

      <p className="mt-12 text-sm leading-6 text-slate-500">
        Important: The current calculator provides only a rough portion
        estimate and does not account for the calorie density of your
        specific food. Do not use its result as a prescribed feeding
        amount. Consult your veterinarian for individualized guidance.
      </p>

      <FAQSchema />
    </main>
  );
}
