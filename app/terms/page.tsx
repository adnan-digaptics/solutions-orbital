import { PageHero } from '@/components/ui';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'Terms for using the Solutions Orbital website.',
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="LEGAL"
        title="Terms & Conditions"
        description="General terms for using this website."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      />
      <section className="section-dark">
        <article className="wrap article-body">
          <h2>Use of this website</h2>
          <p>
            The content on this website is general information about the services Solutions Orbital
            offers. It is not an offer or a binding quotation.
          </p>
          <h2>Projects and services</h2>
          <p>
            Scope, deliverables, timelines, fees, intellectual property and support for any project are
            set out in a separate written agreement or proposal signed by both parties.
          </p>
          <h2>Illustrative content</h2>
          <p>
            Interface illustrations and solution patterns on this site are examples. They do not
            represent specific client work or guaranteed results.
          </p>
          <h2>Intellectual property</h2>
          <p>
            Text, design and graphics on this site belong to Solutions Orbital unless stated otherwise,
            and may not be copied without permission.
          </p>
          <h2>Limitation of liability</h2>
          <p>
            We take care to keep information accurate but provide it without warranty. We are not liable
            for loss arising from reliance on the general information on this site.
          </p>
          <p className="form-note">
            Last updated: December 2026. These terms should be reviewed by qualified legal counsel before
            relying on them.
          </p>
        </article>
      </section>
    </>
  );
}
