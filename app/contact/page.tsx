import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui';
import { Photo } from '@/components/photo';
import { LeadFormEmbed } from '@/components/lead-form-embed';

export const metadata = {
  title: 'Contact & Consultation',
  description:
    'Book a software engineering, AI, or digital transformation consultation with Solutions Orbital.',
};

export default function Page() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <>
      <PageHero
        kicker="GET A CONSULTATION"
        title="Discuss your next digital initiative."
        description="Tell us what you are building, where operations are bottlenecked, or how we can help modernize your stack."
      />
      <section className="section-dark">
        <div className="wrap contact-grid">
          <aside className="detail-panel" data-reveal>
            <div style={{ marginBottom: 24 }}>
              <Photo name="contactDesk" ratio="16 / 8" sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
            <span className="eyebrow">DIRECT CONSULTATION</span>
            <h2>Start with technical clarity.</h2>
            <p>
              Whether you need a custom web platform, ERP/CRM integration, or
              an AI automation pilot, we begin with a structured discovery call
              and clear PKR milestone scope.
            </p>
            <div className="contact-line">
              <MapPin size={18} />
              <span>Serving startups, SMEs &amp; enterprises across Pakistan</span>
            </div>
            {email && (
              <a className="contact-line" href={`mailto:${email}`}>
                <Mail size={18} />
                {email}
              </a>
            )}
            {wa && (
              <a
                className="contact-line"
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Message on WhatsApp
              </a>
            )}
          </aside>
          <LeadFormEmbed />
        </div>
      </section>
    </>
  );
}
