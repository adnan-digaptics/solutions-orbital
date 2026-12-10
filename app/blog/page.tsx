import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { posts } from '@/lib/content';
import { PageHero, CTA } from '@/components/ui';
import { Photo } from '@/components/photo';
import { postPhoto } from '@/lib/photos';

export const metadata = {
  title: 'Blog',
  description:
    'Practical articles on software development, AI, automation and digital strategy for businesses in Pakistan.',
};

export default function Page() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHero
        kicker="BLOG"
        title="Practical notes on building software."
        description="Short, plain-language articles on software, AI and automation for business owners and teams."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />
      <section className="section-dark">
        <div className="wrap">
          <Link href={`/blog/${lead.slug}`} className="blog-lead blog-lead-split" data-reveal>
            <div style={{ display: 'grid', gap: 14 }}>
              <span className="micro">{lead.category} · {lead.readTime}</span>
              <h2>{lead.title}</h2>
              <p>{lead.description}</p>
              <span className="text-link">
                Read article <ArrowUpRight size={15} />
              </span>
            </div>
            <Photo name={postPhoto[lead.slug] ?? 'team'} ratio="4 / 3" sizes="(max-width: 960px) 100vw, 560px" priority />
          </Link>
          <div className="insight-grid">
            {rest.map((item, i) => (
              <Link href={`/blog/${item.slug}`} className="insight-card" key={item.slug} data-reveal>
                <div className="insight-meta">
                  <span>0{i + 2} · {item.category}</span>
                  <span>{item.readTime}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="text-link">
                  Read article <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
