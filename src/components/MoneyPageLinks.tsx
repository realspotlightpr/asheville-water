import { Link } from "react-router-dom";
import { moneyPages } from "../data/seoBuildData";

export function MoneyPageLinks({ omit, heading }: { omit?: string; heading?: string }) {
  const links = moneyPages.filter((page) => page.href !== omit);
  const current = moneyPages.find((page) => page.href === omit);
  return (
    <section className="bg-white py-16" aria-labelledby="money-page-links">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="money-page-links" className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          {heading ?? "Choose the page that matches the job"}
        </h2>
        {current && <p className="mt-4 max-w-3xl font-body leading-7 text-ink/75">{current.intent}</p>}
        {!current && (
          <p className="mt-4 max-w-3xl font-body leading-7 text-ink/75">
            Three guides cover the work we do most often. Each one is the page to use for that job: filtration systems, whole-home filtration, or well-water treatment.
          </p>
        )}
        <ul className={`mt-8 grid gap-5 ${links.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {links.map((page) => (
            <li key={page.href}>
              <Link to={page.href} className="flex h-full flex-col rounded-2xl border border-mist bg-mist/40 p-6 transition hover:-translate-y-1 hover:border-sky/40 hover:shadow-md">
                <span className="font-heading text-lg font-bold text-navy">{page.label}</span>
                <span className="mt-3 font-body text-sm leading-6 text-ink/70">{page.description}</span>
                <span className="mt-4 font-body text-sm font-semibold text-specialist">Read the guide →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
