import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import ProjectsSection from '@/components/sections/ProjectsSection';
import CaseStudiesSection from '@/components/sections/CaseStudiesSection';
import EngineeringSection from '@/components/sections/EngineeringSection';
import LabSection from '@/components/sections/LabSection';
import TerminalSection from '@/components/sections/TerminalSection';
import PortfolioChatbot from '@/components/PortfolioChatbot';
import { publicMetadata } from '@/lib/site';
import styles from './Projects.module.css';

export const metadata = publicMetadata(
  '/projects', 'Projects and case studies | Srinivasan B',
  'Browse all seven applications, their architecture, design decisions and interactive examples.',
);

export default function Projects() {
  return (
    <main className={styles.page} id="main-content">
      <nav className={styles.navigation} aria-label="Project navigation">
        <Link href="/" prefetch={false}>← Portfolio</Link>
        <a href="#case-studies">Case studies</a>
        <a href="#engineering">Engineering</a>
        <a href="#ai-lab">AI lab</a>
        <a href="#terminal">Terminal</a>
        <a href="/recruiter">Recruiter view</a>
        <ThemeToggle />
      </nav>
      <h1 className={styles.title}>Projects and case studies</h1>
      <section id="projects"><ProjectsSection /></section>
      <section id="case-studies"><CaseStudiesSection /></section>
      <section id="engineering"><EngineeringSection /></section>
      <section id="ai-lab"><LabSection /></section>
      <section id="terminal"><TerminalSection portfolioPath="/" /></section>
      <div className={styles.navigation}><Link href="/" prefetch={false}>← Portfolio</Link><Link href="/#contact" prefetch={false}>Get in touch →</Link></div>
      <PortfolioChatbot />
    </main>
  );
}
