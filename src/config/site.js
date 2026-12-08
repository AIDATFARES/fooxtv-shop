/**
 * FooxTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for FooxTV.
 */

export const site = {
  name: 'FooxTV',
  shortName: 'FooxTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Foox TV', 'Foox IPTV', 'FooxTV IPTV', 'Foox TV IPTV', 'fooxtv.store'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.fooxtv.store',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Best IPTV subscription: live TV and 200,000+ VOD titles in up to 4K.',
  description:
    'FooxTV (also typed Foox TV) is an IPTV subscription for the USA, Canada and Europe with 50,000+ live channels, 200,000+ VOD movies and series, an EPG guide, 1 to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/fooxtv-share.png',
  themeColor: '#0b1a14',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi FooxTV, could you tell me more about your IPTV plans?',
  header: 'Hi FooxTV, I have a question before I order.',
  support: 'Hi FooxTV, I need a hand with my setup.',
  help: (topic) => `Hi FooxTV, I read "${topic}" in your help centre and I am still stuck.`,
  installation: (device) => `Hi FooxTV, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi FooxTV, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi FooxTV, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What happens next?`,
  channels: 'Hi FooxTV, can you check whether the channels I follow are in your line-up?',
  category: (name) => `Hi FooxTV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hi FooxTV, could I get a free trial to test the service?',
  reseller: (credits, price) =>
    credits
      ? `Hi FooxTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hi FooxTV, I would like to know how becoming a reseller works.',
  resellerDemo: 'Hi FooxTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hi FooxTV, I have a question for the team.',
};
