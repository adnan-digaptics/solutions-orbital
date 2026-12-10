import { PageHero } from '@/components/ui';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Solutions Orbital handles information submitted through this website.',
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="LEGAL"
        title="Privacy Policy"
        description="How this website handles the information you share with us."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />
      <section className="section-dark">
        <article className="wrap article-body">
          <h2>Information you give us</h2>
          <p>
            The consultation form prepares a message in your browser. It does not send or store your
            details on our servers. If you then choose to send it by email or WhatsApp, the content is
            passed to that service and handled under its own terms.
          </p>
          <h2>How we use it</h2>
          <p>
            We use the details you send to respond to your enquiry, prepare a proposal and manage our
            relationship with you. We do not sell personal information.
          </p>
          <h2>Third-party services</h2>
          <p>
            Links to email, WhatsApp and other external sites are governed by those services’ policies.
            Please avoid sending confidential business or personal data in an initial enquiry.
          </p>
          <h2>Cookies and analytics</h2>
          <p>
            This site does not set tracking cookies of its own. If analytics are added in future, this
            policy will be updated before they are enabled.
          </p>
          <h2>Your choices</h2>
          <p>
            You may ask us to correct or delete information you have shared with us by contacting us
            using the details on the Contact page.
          </p>
          <p className="form-note">Last updated: December 2026.</p>
        </article>
      </section>
    </>
  );
}
