import { ArrowUp } from 'lucide-react';
import styles from './sections/Contact.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="orbit-width">
        <p>© {new Date().getFullYear()} Srinivasan B · Full Stack &amp; AI Developer</p>
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
