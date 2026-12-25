export default function Reveal({ children, className = '' }) {
  return <div className={`content-reveal ${className}`}>{children}</div>;
}
