import { SITE_FAQ } from "@/lib/schema";

export function SiteFaq() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
        <h2 className="text-3xl tracking-tight text-bone md:text-4xl">
          Frequently asked
        </h2>
        <dl className="mt-10 max-w-3xl space-y-8">
          {SITE_FAQ.map((item) => (
            <div key={item.question}>
              <dt className="text-base text-bone">{item.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-mist">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
