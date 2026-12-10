import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts } from '@/lib/content';
import { PageHero, CTA } from '@/components/ui';
import { Photo } from '@/components/photo';
import { postPhoto } from '@/lib/photos';

export function generateStaticParams() {
  return posts.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = posts.find((x) => x.slug === slug);
  return { title: s?.title ?? 'Article', description: s?.description };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = posts.find((x) => x.slug === slug);
  if (!s) notFound();
  const more = posts.filter((x) => x.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero
        kicker={`${s.category} · ${s.readTime}`}
        title={s.title}
        description={s.description}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: s.category }]}
      />
      <section className="section-dark">
        <article className="wrap article-body">
          <div className="blog-hero-photo">
            <Photo name={postPhoto[s.slug] ?? 'team'} ratio="16 / 8" sizes="(max-width: 900px) 100vw, 820px" priority />
          </div>
          {s.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
          <Link href="/blog" className="text-link">
            ← Back to all articles
          </Link>
        </article>
      </section>
      <section className="section-dark-alt">
        <div className="wrap">
          <div className="insight-grid two">
            {more.map((item) => (
              <Link href={`/blog/${item.slug}`} className="insight-card" key={item.slug} data-reveal>
                <div className="insight-meta">
                  <span>{item.category}</span>
                  <span>{item.readTime}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
