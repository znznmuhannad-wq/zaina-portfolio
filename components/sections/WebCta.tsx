import html from '@/components/markup/web-cta';

export default function WebCta() {
  return (
    <section
      id="web-cta"
      className="web-cta-section fluid-section-py fluid-section-px relative z-20"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
