import LabSection from '@/components/sections/LabSection';
import EngineeringSection from '@/components/sections/EngineeringSection';
import CaseStudiesSection from '@/components/sections/CaseStudiesSection';
import TerminalSection from '@/components/sections/TerminalSection';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ContactSection from '@/components/sections/ContactSection';
import PortfolioChatbot from '@/components/PortfolioChatbot';
import Navbar from '@/components/Navbar';

import Footer from '@/components/Footer';
import { publicMetadata, siteUrl } from '@/lib/site';

export const metadata = publicMetadata(
  '/', 'Srinivasan B | Full Stack & AI Developer',
  'Explore Srinivasan B’s DigiGold work, AI receipt recognition, interactive demos and full stack projects built with React, Next.js and PostgreSQL.',
);

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  mainEntity: {
    '@type': 'Person',
    name: 'Srinivasan B',
    url: siteUrl,
    jobTitle: 'Full Stack & AI Developer',
    email: 'bsrinivasan2004@gmail.com',
    address: {
      '@type': 'PostalAddress', addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu', addressCountry: 'IN',
    },
    sameAs: ['https://www.linkedin.com/in/srinivasan2004/', 'https://github.com/Srinivasanb2004'],
    knowsAbout: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Optical character recognition'],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="read-progress" aria-hidden="true" />
      <Navbar />
      <PortfolioContent />
      <Footer />
      <PortfolioChatbot />
    </>
  );
}

function PortfolioContent() {
  return (
    <main id="main-content" tabIndex={-1} className="relative isolate">
      <section id="home" tabIndex={-1} className="cinematic-section">
        <HeroSection />
      </section>

      <section id="about" tabIndex={-1} className="cinematic-section">
        <AboutSection />
      </section>

      <section id="skills" tabIndex={-1} className="cinematic-section">
        <SkillsSection />
      </section>

      <section id="engineering" tabIndex={-1} className="cinematic-section">
        <EngineeringSection />
      </section>

      <section id="experience" tabIndex={-1} className="cinematic-section">
        <ExperienceSection />
      </section>

      <section id="projects" tabIndex={-1} className="cinematic-section">
        <ProjectsSection />
      </section>

      <section id="case-studies" tabIndex={-1} className="cinematic-section">
        <CaseStudiesSection />
      </section>

      <section id="ai-lab" tabIndex={-1} className="cinematic-section">
        <LabSection />
      </section>

      <section id="terminal" tabIndex={-1} className="cinematic-section">
        <TerminalSection />
      </section>

      <section id="contact" tabIndex={-1} className="cinematic-section">
        <ContactSection />
      </section>
    </main>
  );
}
