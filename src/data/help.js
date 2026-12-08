/**
 * Help centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'FooxTV Help: First Steps, Logins & TV Guide',
    metaDescription: 'FooxTV help for beginners: how to order the best IPTV subscription, pick Xtream, M3U or MAG login and switch on the EPG for 50,000+ channels.',
    intro: 'Your first day with FooxTV in order: from picking a plan to the moment your first channel plays.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'An agent answers in that chat, confirms the amount and how to pay, and then activates your line. Nothing is ever charged on the website itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U link or MAG portal',
        body: [
          'Your login comes in one of three forms. **Xtream Codes** is a server address plus a username and a password. An **M3U link** is a single playlist URL that most players accept. A **MAG portal** is a web address you enter in the settings of a MAG box.',
          'Xtream Codes is normally the neatest option because the app loads channel groups, the guide and the VOD shelves together. An M3U link is a handy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that lists what is playing now and next on each channel. FooxTV includes it, and it shows up in any app that can read guide data.',
          'Give it a few minutes to fill after your first sign-in. If it stays blank, run the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'FooxTV runs inside third-party player apps. The best one depends on your device, so we name an app that works well on your model at the moment.',
          'Install it, then open the [guide for your device](/installation/). The player can live on several devices; your plan only decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as we sent it. It is case-sensitive, and a stray space at the end causes an error. The first sync fetches the channel list and the guide and can take a minute or two.',
          'When it ends, mark the channels you watch most as favourites so that they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. WhatsApp opens with your answers typed in.',
          'We send the trial login in the same chat. It costs nothing, and you choose a plan only if you are happy. Our [plan-choosing article](/blog/choose-iptv-plan/) lists what to look at.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'FooxTV Fixes: Buffering, Login & Guide Problems',
    metaDescription: 'FooxTV fixes for the most common IPTV problems: buffering, a refused login, an empty TV guide, a dead channel or a crashing app. 24/7 WhatsApp help.',
    intro: 'Short fixes for the faults we see most often. If none of them works, the team is on WhatsApp all day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Picture freezes or buffers',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause large downloads, game updates and other streams in the house.',
          'Check the screen count too: a phone or a spare TV left playing still counts against your plan. The [buffering guide](/blog/fix-iptv-buffering/) covers every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Type the details in again by hand. Look for capital letters, a zero typed as the letter O, and a missing "http://" or port number in the server address.',
          'Still failing? Send the [team](/contact/) a photo of the error. We check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The programme guide is blank',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, look for "Refresh EPG" or "Update guide" and run it once.',
          'Some apps only read the guide through an Xtream Codes login. If you are on an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that one channel; send us its exact name and group.',
          'If nothing plays, restart the app and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes by itself',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it keeps closing, reinstall the player or ask us for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'FooxTV Billing: Renewals, Screens & 5-Day Refunds',
    metaDescription: 'FooxTV billing answers on the best IPTV subscription value: renewing, adding a screen and the 5-day refund window. Plans from $35, never auto-renewed.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews itself, because this website stores no card details. Message us before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan to the [team](/contact/) and we explain how it is added to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'When a technical fault blocks playback and we cannot resolve it within 5 days of purchase, you can request a refund. The conditions sit in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'Your login belongs to your own household. Do not post it or pass it around: shared lines can be suspended and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
