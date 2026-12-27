import Navbar from '@/components/layout/Navbar';
import MobileMenu from '@/components/layout/MobileMenu';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import SocialDesignHero from '@/components/sections/SocialDesignHero';
import WebCta from '@/components/sections/WebCta';
import HighlightedProjects from '@/components/sections/HighlightedProjects';
import BrandIdentity from '@/components/sections/BrandIdentity';
import Portfolio from '@/components/sections/Portfolio';
import PlasticArt from '@/components/sections/PlasticArt';
import VideoProjects from '@/components/sections/VideoProjects';
import WebProjects from '@/components/sections/WebProjects';
import PackagingProjects from '@/components/sections/PackagingProjects';
import BrandingProjects from '@/components/sections/BrandingProjects';
import SocialMediaProjects from '@/components/sections/SocialMediaProjects';
import GameSection from '@/components/sections/GameSection';
import Contact from '@/components/sections/Contact';
import Modal from '@/components/overlays/Modal';

// Work comes first, then the person behind it. Two rules to keep when moving things:
// the folder sections (WebProjects … PlasticArt) open right under Portfolio, and
// Skills tucks under the About sheet with a negative margin, so those stay together.
export default function Home() {
  return (
    <>
      <Navbar />
      <MobileMenu />
      <Hero />
      <HighlightedProjects />
      <WebCta />
      <SocialDesignHero />
      <Portfolio />
      <WebProjects />
      <BrandingProjects />
      <PackagingProjects />
      <SocialMediaProjects />
      <VideoProjects />
      <PlasticArt />
      <BrandIdentity />
      <About />
      <Skills />
      <GameSection />
      <Modal />
      <Contact />
      <Footer />
    </>
  );
}
