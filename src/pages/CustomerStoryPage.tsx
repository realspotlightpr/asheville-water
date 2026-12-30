import { Link, useParams } from "react-router-dom";
import { CtaBand } from "../components/CtaBand";
import { Seo } from "../components/Seo";
import { siteUrl } from "../data/seo";
import stories from "../data/customerStories.json";
import { NotFound } from "./NotFound";

export function CustomerStoryPage() {
  const { slug } = useParams();
  const story = stories.find((item) => item.slug === slug);
  if (!story) return <NotFound />;
  const path = '/resources/customer-stories/' + story.slug + '/';
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: story.heading,
      description: story.description,
      datePublished: story.published,
      author: { "@type": "Organization", name: "Asheville Water Specialists", url: siteUrl },
      mainEntityOfPage: siteUrl + path,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: "Guide Library", item: siteUrl + "/resources/library/" },
        { "@type": "ListItem", position: 3, name: story.heading, item: siteUrl + path },
      ],
    },
  ];

  return (
    <>
      <Seo title={story.title} description={story.description} path={path} schema={schema} />
      <header className="relative isolate overflow-hidden bg-navy py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-sky/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 font-body text-xs text-white/65">
            <Link to="/" className="hover:text-white">Home</Link><span>/</span><Link to="/resources/library" className="hover:text-white">Guide Library</Link><span>/</span><span className="text-sky">Customer perspectives</span>
          </nav>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-sky">Customer perspective · Water education</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight sm:text-5xl">{story.heading}</h1>
          <p className="mt-5 max-w-3xl font-body text-lg leading-relaxed text-white/75">{story.description}</p>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-16">
        <section className="relative rounded-3xl border border-sky/25 bg-mist px-6 py-8 sm:px-9" aria-labelledby="customer-perspective">
          <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-specialist">Customer feedback</p>
          <h2 id="customer-perspective" className="mt-3 font-heading text-2xl font-bold text-navy">What a homeowner reported</h2>
          <p className="mt-4 font-body text-lg leading-8 text-ink/75">{story.review.summary}</p>
          <p className="mt-4 font-body text-sm leading-6 text-ink/65">{story.review.attribution}. Individual experience; results vary with water chemistry, system configuration, and upkeep.</p>
          <a className="mt-5 inline-block font-body text-sm font-semibold text-specialist underline underline-offset-4" href={story.review.url} target="_blank" rel="noreferrer">Read public reviews on Google Maps ↗</a>
        </section>
        <div className="mt-12 space-y-11">
          {story.sections.map((section, i) => (
            <section key={section.heading}>
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-specialist font-heading text-sm font-bold text-white">{i + 1}</span>
                <h2 className="pt-1 font-heading text-2xl font-bold text-navy sm:text-3xl">{section.heading}</h2>
              </div>
              <div className="mt-4 space-y-4 sm:pl-13">
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="font-body text-base leading-8 text-ink/75">{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-2xl border border-mist bg-slate-50 p-6">
          <h2 className="font-heading text-xl font-bold text-navy">Keep learning</h2>
          <ul className="mt-4 space-y-3">
            {story.related.map((guide) => <li key={guide.href}><Link to={guide.href} className="font-body font-semibold text-specialist underline-offset-4 hover:underline">{guide.label} →</Link></li>)}
            {story.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer" className="font-body text-sm font-semibold text-specialist underline-offset-4 hover:underline">{source.label} ↗</a></li>)}
          </ul>
        </section>
        <div className="mt-8"><Link to="/resources/library" className="font-body text-sm font-semibold text-specialist hover:underline">← Complete guide library</Link></div>
      </article>
      <CtaBand heading="Let's Start With Your Water" sub="Tell us what you're noticing and we'll explain the next step for your household." />
    </>
  );
}
