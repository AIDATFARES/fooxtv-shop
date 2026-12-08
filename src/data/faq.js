export const faqCategories = [
  {
    id: 'basics',
    title: 'Getting to know FooxTV',
    items: [
      { q: 'What exactly is FooxTV?', a: 'FooxTV is a subscription that delivers television over the internet. Instead of a dish or a cable box, a player app on your Smart TV, streaming stick, phone or computer opens a library of 50,000+ live channels and 200,000+ VOD films and series with one login. Every device has a short [setup guide](/installation/).' },
      { q: 'Should I write FooxTV or Foox TV?', a: 'Either one finds us. The name is FooxTV, but plenty of people search for Foox TV, Foox IPTV or FooxTV IPTV, and all of those end up on this website.' },
      { q: 'What do I get with every plan?', a: 'The same full service on every plan: 50,000+ live channels, 200,000+ VOD titles, 4K and Full HD streams and an EPG guide. Only the length and the number of simultaneous screens change. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a satellite dish, an aerial or a set-top box?', a: 'None of them. You need a home internet line, a [device from the supported list](/devices/), a free player app and the login we send you.' },
      { q: 'Is there a free trial of FooxTV?', a: 'Yes. Fill in the [free trial form](/free-trial/) and we answer on WhatsApp with test access. You judge the picture on your own TV and your own line before spending anything.' },
      { q: 'Where is FooxTV meant to be used?', a: 'It is built around homes in the USA, Canada and Europe, while the line-up gathers channels from every part of the world. Living somewhere else? [Ask first](/contact/) and we will tell you honestly.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the subscriptions?', a: 'Choose 3, 6 or 12 months, each available for 1, 2 or 3 screens. The [prices page](/pricing/) lists the total and the monthly equivalent of every plan.' },
      { q: 'What is a "screen" in my plan?', a: 'A screen is any device that is streaming right now. You can install the app on as many devices as you want; the plan only limits how many play together.' },
      { q: 'Does a 2-screen plan cost less than two separate plans?', a: 'It does. Two screens on one plan cost 10% less than buying two single-screen plans of the same length.' },
      { q: 'Can I upgrade or extend later?', a: 'Normally yes. [Write to us](/contact/) with your current plan and we explain how to add a screen or add months.' },
      { q: 'Will the subscription renew on its own?', a: 'No. We hold no card details on this website, so nothing is charged automatically. You renew when you decide to, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch FooxTV on?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app is the right one?', a: 'That depends on the device. When you order, we recommend an app that currently runs well on your model. The [login types article](/support/getting-started/#login-types) shows what each kind of app asks for.' },
      { q: 'Does it work when I am away from home?', a: 'Yes. The login works on any internet line, at home or abroad, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How does my login reach me?', a: 'Once your order is confirmed, we send Xtream Codes details, an M3U link or a MAG portal address in your WhatsApp chat.' },
      { q: 'Is the setup complicated?', a: 'Not at all: install a player, type in the login and give the list a minute to load. Each [guide](/installation/) takes a few minutes, and the team can stay with you while you do it.' },
      { q: 'Is a TV guide part of the service?', a: 'Yes, the EPG is included and appears in apps that support it, showing what is on now and what follows. The [EPG help article](/support/getting-started/#epg-guide) explains how to switch it on.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay for a plan?', a: 'Choose a plan on the [order page](/order/) or press an order button; the payment options and the activation are then handled with you in WhatsApp. This website itself never takes money.' },
      { q: 'What if FooxTV does not work on my setup?', a: 'If a technical fault stops you from watching and we cannot solve it within 5 days of your purchase, you may ask for a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'When something goes wrong',
    items: [
      { q: 'What internet speed do I need?', a: 'Roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable beats Wi-Fi for steadiness. Our [buffering guide](/blog/fix-iptv-buffering/) walks through the checks in order.' },
      { q: 'A single channel will not play. What now?', a: 'Open two other channels to see whether your line is fine, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more fixes.' },
      { q: 'When is someone available to help?', a: 'At every hour. People read and answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Do I really pay nothing for the trial?', a: 'Nothing. No card details are asked for. Your test access arrives in WhatsApp.' },
  { q: 'What is worth testing?', a: 'Open a few live channels, look at the TV guide and judge the picture on your own device and line. List the channels you care about in the form, and the [plan-choosing article](/blog/choose-iptv-plan/) has more ideas.' },
  { q: 'And after the trial ends?', a: 'You owe nothing. If you liked it, pick a [plan](/pricing/) and we switch it on for you.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Tick "MAG portal" in the form, then send the MAC address printed under the box once we reply.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit covers one month on one client connection. A one-screen 12-month line uses 12 credits, a two-screen 3-month line uses 6.' },
  { q: 'Who sets the price my clients pay?', a: 'You do. Charge what your market accepts and use the [margin calculator](/reseller/#calculator) for a quick estimate.' },
  { q: 'How do I receive my panel?', a: 'Pick a credit pack and send the request through WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'May I look at the panel before buying?', a: 'Of course. Ask for a demo in WhatsApp and we show you how lines are created and renewed.' },
  { q: 'Who answers my customers?', a: 'You are their first contact. FooxTV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
