import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FooxTV Order – Choose Your IPTV Plan Online';
const description =
  'FooxTV order: the best IPTV subscription in 3, 6 or 12 months, 1 to 3 screens and your device, confirmed on WhatsApp. 50,000+ channels and 4K on every plan.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Prices', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order a FooxTV plan"
        lead="Choose the length, the screens and your device, and the form writes the WhatsApp message for you. An agent then confirms the total, the payment and the activation in the chat. Prefer to compare first? Look at [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
