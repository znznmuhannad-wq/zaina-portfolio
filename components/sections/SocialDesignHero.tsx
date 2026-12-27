import html from '@/components/markup/social-design-hero';

export default function SocialDesignHero() {
  return (
    <section
      id="social-design-hero"
      className="fluid-section-px relative z-20"
      role="region"
      aria-label="Social media design"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
