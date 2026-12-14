import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

if (process.env.VERCEL_ENV === 'production') {
  const issues = [];
  if (!process.env.DATABASE_URL?.trim()) issues.push('DATABASE_URL is missing');
  if (!/^[a-f0-9]{64}$/i.test(process.env.PORTFOLIO_OWNER_KEY || '')) {
    issues.push('PORTFOLIO_OWNER_KEY must contain exactly 64 hexadecimal characters');
  }
  if (issues.length) throw new Error('Vercel Production configuration: ' + issues.join('. '));
  const cli = fileURLToPath(import.meta.resolve('prisma/build/index.js'));
  execFileSync(process.execPath, [cli, 'migrate', 'deploy'], {
    stdio: 'inherit',
  });
}
