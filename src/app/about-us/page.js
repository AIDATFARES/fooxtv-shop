import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FooxTV – About the IPTV Team Behind Foox TV';
const description =
  'FooxTV, also typed Foox TV or Foox IPTV: meet the team and see how the service works, with 50,000+ channels, 200,000+ VOD titles and 24/7 WhatsApp support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with the facts in hand.' },
  { icon: 'devices', title: 'The hardware you own', text: 'FooxTV runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers a single device, so you only read the steps that apply.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message lands with an agent who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About FooxTV', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Who we are"
        title="The team behind FooxTV"
        lead="FooxTV (sometimes typed Foox TV or Foox IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and films on their own terms: no cable contract, no dish and no technical know-how required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-family-sofa.webp" alt="A family relaxing together on a sofa in the evening with popcorn, the kind of night FooxTV IPTV is made for" width={2560} height={1440} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What FooxTV does</h2>
            <p>
              We send live channels and an on-demand library to your home over the internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type the login we give you and the whole line-up appears, sorted by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Few homes watch on one screen any more: the match is on in the lounge, someone binges a series on a tablet and the news runs on a phone. FooxTV is built around that, with <Link href="/pricing/">plans that read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="FooxTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four principles" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built for the USA, Canada and Europe</h2>
          <p>
            FooxTV is made for viewers in the USA, Canada and Europe. The line-up holds national and local channels from those regions and packages from the rest of the world. Need something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For resellers</h2>
          <p>
            Independent sellers can offer FooxTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price as they wish.
          </p>
          <h2>Rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions for the FooxTV team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
