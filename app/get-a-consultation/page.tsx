import { Check, Clock, FileText, Phone } from 'lucide-react';
import { PageHero } from '@/components/ui';
import { Photo } from '@/components/photo';
import { LeadFormEmbed } from '@/components/lead-form-embed';

export const metadata = {
  title: 'Get a Consultation',
  description:
    'Book a free consultation with Solutions Orbital to discuss your software, web, mobile, AI or automation project.',
};

const steps = [
  { icon: Phone, t: 'Short discovery call', d: 'Thirty minutes to understand your goals and current tools.' },
  { icon: FileText, t: 'Written proposal', d: 'Scope, milestones, timeline and price in PKR.' },
  { icon: Clock, t: 'Reply within one working day', d: 'We respond to every enquiry personally.' },
];

export default function Page() {
  return (
    <>
      <PageHero
        kicker="GET A CONSULTATION"
        title="Tell us what you want to build."
        description="Share a few details and we will come back with questions and a suggested way forward. No obligation."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Get a Consultation' }]}
      />
      <section className="section-dark">
        <div className="wrap contact-grid">
          <aside className="detail-panel" data-reveal>
            <div style={{ marginBottom: 24 }}>
              <Photo name="consultHandshake" ratio="16 / 8" sizes="(max-width: 900px) 100vw, 40vw" />
            </div>
            <span className="eyebrow">WHAT HAPPENS NEXT</span>
            <h2>A clear, low-pressure start.</h2>
            <div className="steps">
              {steps.map(({ icon: Icon, t, d }) => (
                <div key={t} className="step">
                  <span><Icon size={18} /></span>
                  <div>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <ul className="check-list">
              <li><Check size={16} /> Your information stays confidential</li>
              <li><Check size={16} /> You are not obliged to proceed</li>
            </ul>
          </aside>
          <LeadFormEmbed form="consulting" />
        </div>
      </section>
    </>
  );
}
