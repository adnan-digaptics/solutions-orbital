import Script from 'next/script';

/** Forms hosted on links.360growthlab.com. */
const forms = {
  contact: { id: 'ZXz23qWwVBhu20tJ8ZMm', name: 'Contact  Form Adnan Khan ' },
  consulting: { id: 'dPZUWIbXkvnuwQPRsxdw', name: 'Consulting Form Adnan Khan ' },
} as const;

/**
 * Embeds a hosted form as an iframe. form_embed.js is the host's companion
 * script: it resizes the iframe to fit the form so it never shows an inner
 * scrollbar. Next.js loads it once even when used on several pages.
 */
export function LeadFormEmbed({ form = 'contact' }: { form?: keyof typeof forms }) {
  const { id, name } = forms[form];
  return (
    <div className="lead-embed" data-reveal>
      <iframe
        src={`https://links.360growthlab.com/widget/form/${id}`}
        style={{ width: '100%', height: '100%', border: 'none', borderRadius: 8 }}
        id={`inline-${id}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={name}
        data-height="586"
        data-layout-iframe-id={`inline-${id}`}
        data-form-id={id}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title={name}
      />
      <Script src="https://links.360growthlab.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
