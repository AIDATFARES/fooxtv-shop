import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'FooxTV on Firestick and Fire TV: pick a player in the Amazon Appstore, sign in and open 50,000+ channels in up to 4K. Short steps, 24/7 WhatsApp help.',
  'android-tv': 'FooxTV for Android TV and Google TV: add a Google Play player, type your login and stream live TV and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'FooxTV on a Samsung Smart TV without any extra box: find a player in Samsung Apps, add your playlist and watch 4K channels with the EPG guide.',
  'lg-tv': 'FooxTV for LG webOS TVs: install a player, connect your playlist and stream live sport, news and films with no extra hardware, plus quick fixes.',
  'apple-tv': 'FooxTV for Apple TV: get a player from the App Store, sign in with the Siri Remote and enjoy live channels and 4K movies on tvOS.',
  mag: 'FooxTV for MAG boxes: send us the MAC address, enter the portal URL, restart and your channel list loads with the EPG guide. Error fixes included.',
  iphone: 'FooxTV for iPhone and iPad: install a player, sign in and take live TV and series wherever you go, then AirPlay it to the TV at home.',
  android: 'FooxTV for Android phones and tablets: add a Google Play player, sign in and watch live TV and films anywhere, or cast to your TV with one tap.',
  windows: 'FooxTV for Windows PCs: open a Microsoft Store player or VLC with your M3U link and watch live TV and 4K movies. Steps and fixes for common errors.',
  mac: 'FooxTV for Mac: make a MacBook or iMac your TV with a native player or VLC, 50,000+ live channels and a 200,000+ title VOD library.',
};

const guideTitle = (name) => {
  const long = `FooxTV on ${name}: Easy Setup Guide`;
  return long.length <= 60 ? long : `FooxTV on ${name}: Setup Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `FooxTV setup guide for ${g.device.seoName || g.device.name}: add a player, type your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Ask for live help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Steps for {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} problems and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or search the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More to read</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U and MAG logins</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Time to watch on ${g.device.short}`}
        text="Choose a [FooxTV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login arrives on WhatsApp as soon as the line is live."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message FooxTV"
      />
    </>
  );
}
