import type { Metadata } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import PortfolioChatbot from '@/components/PortfolioChatbot';
import Modes from './Modes';
import styles from './experience.module.css';

const geist = localFont({
  src: '../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',
  weight: '100 900',
  variable: '--font-preview',
});
const mono = localFont({
  src: '../../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2',
  weight: '100 900',
  variable: '--font-preview-mono',
});

export const metadata: Metadata = {
  title: 'Portfolio 3.0 · The Architecture of Intelligence',
  description: 'Explore the layers behind Srinivasan B’s work through an interactive 3D architecture study.',
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={[styles.experience, geist.variable, mono.variable].join(" ")}>
      <a href="#v3-content" className="skip-link">Skip to content</a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Srinivasan B — original portfolio">SB<span>.</span></Link>
        <Modes />
        <Link href="/" className={styles.back}>Original portfolio <span aria-hidden="true">↗</span></Link>
        <PortfolioChatbot inline />
      </header>
      {children}
      <footer className={styles.footer}>
        <span>Srinivasan B / Portfolio 3.0</span>
        <Link href="/#contact">Get in touch <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
