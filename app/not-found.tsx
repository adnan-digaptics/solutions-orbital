import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageHero
        kicker="404 · PAGE NOT FOUND"
        title="We could not find that page."
        description="The link may be outdated or the page may have moved. These are good places to continue."
      >
        <div className="hero-actions">
          <Link href="/" className="button primary">
            Back to home <ArrowUpRight size={16} />
          </Link>
          <Link href="/services" className="button secondary">
            Browse services <ArrowRight size={16} />
          </Link>
          <Link href="/contact" className="button secondary">
            Contact us
          </Link>
        </div>
      </PageHero>
    </>
  );
}
