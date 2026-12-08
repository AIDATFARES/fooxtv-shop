import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FooxTV Reseller Panel – IPTV Credits from $399';
const description =
  'FooxTV reseller program: credit packs from $399, your own panel and prices. Resell the best IPTV subscription with 50,000+ channels and 200,000+ VOD in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, set the length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they expire, so your clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, depending on your client\u2019s device.' },
  { icon: 'coins', title: 'Credits at a glance', text: 'See how many credits remain and what a new line will cost before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects test the service before they pay, as FooxTV does for its own customers.' },
  { icon: 'chat', title: 'Backup from our team', text: 'Reach the FooxTV team on WhatsApp 24/7 for whatever the panel does not answer.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Request a demo', text: 'Watch the panel in action and ask your questions before you spend anything.' },
  { title: 'Pick a credit pack', text: 'Choose a pack below and send the request through WhatsApp.' },
  { title: 'Receive your access', text: 'We confirm the payment and send you the reseller login.' },
  { title: 'Create the first line', text: 'Add a client line, share the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Resellers', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Build your own IPTV business on FooxTV"
        lead="A FooxTV reseller receives a personal panel and a credit balance. You create and renew client lines and set your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as our direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View the credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you create or renew a line, so your cost is clear before every sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits used per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your starting balance" id="packs-title">
            Larger packs bring down the price of each credit. Every pack is confirmed and paid for inside the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Margin calculator" title="Work out your margin" id="calc-title">
            Enter how many one-screen clients you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first client in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">regular plans</Link> fit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Reseller questions" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling FooxTV"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Message the reseller team"
      />
    </>
  );
}
