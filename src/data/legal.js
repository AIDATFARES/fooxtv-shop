import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“FooxTV”, “we”, “us”)` : 'FooxTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'FooxTV Terms of Service: Orders, Screens, Use',
    metaDescription: 'FooxTV terms of service for the best IPTV subscription: how an order is confirmed, how many screens each plan allows, household use, refunds and support.',
    description: 'The rules that apply when you visit this website or take out a FooxTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms apply to every visitor of ${domain} and to every subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['FooxTV provides access to a television service over the internet. After your order is confirmed we send a login that you enter in a compatible player app made by a third party. We neither make nor control those apps.', 'The line-up of channels and VOD titles changes over time. If one channel is important to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['An order starts with a WhatsApp message to us, sent directly or prepared by the [pricing page](/pricing/) or the [order form](/order/). The website itself takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'In the chat we list the payment options available when you order.'] },
      { h: '4. Screens and your household', p: ['Every plan sets how many screens may stream at the same moment. The player can sit on more devices, but only that many can play together.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or posting it online is not permitted and can lead to suspension. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Proper use', p: ['You agree not to use the service unlawfully, not to disturb its operation, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running well, yet the result also depends on your internet line, your device and third-party apps, which we do not control. An uninterrupted service cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect content owners. How to raise a concern is described in the [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['To the extent the law permits, FooxTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights remain untouched.'] },
      { h: '10. Updates to these terms', p: ['These terms may be revised from time to time. The date at the top of the page identifies the current version.'] },
      { h: '11. Applicable law', p: [facts.jurisdiction ? `These terms fall under the laws of ${facts.jurisdiction}.` : `Applicable law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'FooxTV Privacy Policy: No Accounts, No Trackers',
    metaDescription: 'FooxTV privacy policy: no user accounts and no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and your data rights.',
    description: 'What this website and the FooxTV team collect, the reason for it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data from the website', p: ['The website has no customer accounts and keeps nothing you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as the IP address, browser type and pages requested, so that the site can be delivered safely.'] },
      { h: '3. Cookies and browser storage', p: ['We set no advertising or analytics cookies. The site stores one session flag in your browser so that the WhatsApp tip stays closed once dismissed. Should this change, we will update the policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run a subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept as long as they are needed to deliver the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Disclosure', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may grant further rights.`] },
      { h: '9. Changes', p: ['This policy may be amended. The updated date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'FooxTV Refund Policy: 5-Day Fault Window',
    metaDescription: 'FooxTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you can ask for your money back. Full conditions inside.',
    description: 'When a FooxTV subscription can be refunded and how to ask for it.',
    sections: [
      { h: '1. Look before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) on request takes away most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, report it to the team within ${facts.refundWindowDays} days of purchase. If we cannot repair it in that time, you can request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Where refunds do not apply', p: ['Refunds cover faults on our side that support cannot solve. They generally do not apply if the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are sorted out quickly. Please let the team help before a refund is processed.'] },
      { h: '5. Paying the refund', p: ['Approved refunds go back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Statutory rights', p: ['This policy does not restrict any right you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'FooxTV DMCA & Copyright Policy: Notices Explained',
    metaDescription: 'FooxTV DMCA and copyright policy: how a rights holder sends a notice, what it must include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with FooxTV and how counter-notices are treated.',
    sections: [
      { h: '1. Where we stand', p: ['FooxTV respects content owners and expects its customers to do likewise. Each copyright notice is reviewed and valid ones are acted on, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or of someone authorised to act for them', 'A description of the copyrighted work you believe was infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are entitled to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed in error, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed by mistake and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['Subscriptions of users who infringe copyright repeatedly may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
