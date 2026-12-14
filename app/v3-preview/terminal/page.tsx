import TerminalSection from '@/components/sections/TerminalSection';
import styles from '../experience.module.css';

export const metadata = { title: 'Portfolio terminal' };

export default function TerminalPage() {
  return <main id="v3-content" className={styles.terminal} tabIndex={-1}>
    <TerminalSection portfolioPath="/" />
  </main>;
}
