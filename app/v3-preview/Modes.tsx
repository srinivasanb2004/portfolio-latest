'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './experience.module.css';

const modes = [
  ['Cinematic', '/v3-preview'],
  ['Recruiter', '/v3-preview/recruiter'],
  ['Developer', '/v3-preview/developer'],
  ['Terminal', '/v3-preview/terminal'],
];

export default function Modes() {
  const pathname = usePathname();
  return (
    <nav className={styles.modes} aria-label="Portfolio modes">
      {modes.map(([name, href]) => (
        <Link key={name} href={href} aria-current={pathname === href ? 'page' : undefined}>{name}</Link>
      ))}
    </nav>
  );
}
