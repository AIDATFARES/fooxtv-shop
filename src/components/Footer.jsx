import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Not sure which plan fits your home?</p>
            <p>Send us your TV model and the channels you never miss. A real person replies on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">FooxTV</Link> (Foox TV) brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD titles to the screens you have at home. <Link href="/pricing/">Subscriptions begin at $35</Link> for three months, with a <Link href="/support/">help desk</Link> that never closes.
            </p>
            <ul className="footer-region" aria-label="Home markets">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} FooxTV. All rights reserved.</p>
          <p>Product, app and channel names belong to their respective owners and appear only to explain which devices work.</p>
        </div>
      </div>
    </footer>
  );
}
