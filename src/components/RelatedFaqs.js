import Link from 'next/link';

export default function RelatedFaqs({ links }) {
  if (!links?.length) return null;

  return (
    <nav className="related-faq-links" aria-label="相关故障排查">
      <p className="section-kicker">相关故障排查</p>
      {links.map(({ href, label }) => (
        <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>
      ))}
    </nav>
  );
}
