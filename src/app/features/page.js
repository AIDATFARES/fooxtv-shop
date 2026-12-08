import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FooxTV Features – 4K Streams, EPG Guide & 3 Screens';
const description =
  'FooxTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K and Full HD, an EPG guide, Xtream, M3U and MAG logins and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide that is easy to read',
    text: 'Channels sit in groups by type and country, each with its logo and the programme on air. Hop between sport, news and entertainment with the remote and pin your favourites to the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/fx-abc-local.webp',
    alt: 'FooxTV player with local network stations listed by city and a live picture in the main window',
    w: 1920,
    h: 967,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and series have sections of their own, with posters and ratings. Episodes follow season order, and most players pick up at the minute you stopped.',
    points: ['Films and complete series', 'Artwork, ratings and short summaries', 'Resume where you stopped in most apps'],
    image: '/images/player/fx-netflix-movies.webp',
    alt: 'FooxTV movie category with rows of poster artwork showing year and rating',
    w: 1920,
    h: 963,
  },
  {
    eyebrow: 'Live sport',
    title: 'A match on every evening',
    text: 'Basketball, football, baseball, hockey and motorsport each have their own groups, and many games get a channel to themselves, which makes the one you want quick to find.',
    points: ['Sports networks and single-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/fx-nba-package.webp',
    alt: 'FooxTV player showing a basketball game on its own channel next to the sports channel list',
    w: 1920,
    h: 961,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What is inside FooxTV"
        lead="A FooxTV subscription brings together live TV, an on-demand library, a TV guide and a choice of login types. This page shows what each of them means in daily use, so you know what comes with a plan before you compare the [prices](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every FooxTV plan includes" id="all-features-title">
            None of them is locked to a higher [plan](/pricing/): you get all eight whatever the length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three login types" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in the groups, the EPG and the VOD library in one go, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box\u2019s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own screen"
        text="Ask for a [free trial](/free-trial/) or head straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
