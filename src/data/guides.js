import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the FooxTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your FooxTV login',
  body: 'Use the [login type](/support/getting-started/#login-types) from your chat: Xtream Codes (server address, username, password) or an M3U link. Enter the values by hand, since logins are case-sensitive and a single space after the password is the top cause of a "login failed" message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then pick favourites',
  body: 'The first sign-in pulls down the channel list and the TV guide, which takes a minute or two. Once it is done, open a group, start a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A running FooxTV plan or free trial, and the login sent to you on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A bit of free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details instead of pasting them. Watch for capital letters and for a zero typed as the letter O, and check that the server address starts with "http://" and ends with its port. Still stuck? Send a screenshot via the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or pause',
    a: 'Restart the device and the router, use a cable where possible and stop large downloads on the same network. Make sure you are inside the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every step.',
  },
  {
    q: 'The programme guide is empty',
    a: 'Guide data can show up a few minutes after the first sign-in. If it stays blank, look for "Refresh EPG" or "Update guide" in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes almost any TV with an HDMI socket a FooxTV screen. You download one player from the Amazon Appstore, type your [login](/support/getting-started/#login-types) once, and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and select Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait for the button to read Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player, then choose Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield fetch their players straight from Google Play. After you sign in, FooxTV behaves like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, launch the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player we recommended (see [getting started](/support/getting-started/#choosing-a-player)), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Go to Settings → Apps, choose the player and clear its cache and data. Restart via Settings → System → Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store full of IPTV players. Some apps take your FooxTV login on the TV itself, others display a device code that you activate on the player\u2019s website. [LG owners](/installation/lg-tv/) take almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Choose Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look up the player we named.' },
      { title: 'Install and launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, open the player\u2019s website on a phone or computer, type the code and add your FooxTV M3U link or Xtream details. Other apps accept the login on the TV. You can also send the code to the [FooxTV team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and by model year. Ask us for another app that runs on your set, or plug in a [Firestick](/installation/firestick/) as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player from it and FooxTV streams on the TV with no extra box. The steps mirror those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which a few models label simply Apps.' },
      { title: 'Install the player', body: 'Look up the player we recommended, select Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player\u2019s website along with your FooxTV playlist. Otherwise just type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wire is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, FooxTV plays in an App Store player driven by the Siri Remote, a neat setup for the living room. Guides for other devices are in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen open the App Store and select Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, choose Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads FooxTV from a portal that knows the box by its MAC address. We attach the box to your plan and send a [portal address](/support/getting-started/#login-types) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker underneath the box (it usually begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Write the MAC address from the sticker to FooxTV [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 "FooxTV", type the portal URL exactly as sent and press OK to store it.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The FooxTV channel list loads as it starts up.' },
    ],
    troubleshooting: [
      { q: '"Authentication failed" shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, FooxTV goes where you go on iPhone and iPad: the kitchen, the garden, a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, look up the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has ways to use less.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so FooxTV comes along wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during a channel to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store, or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is almost identical.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, press Ctrl + L to open the full playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel only', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch FooxTV in a native Mac App Store player or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, type your FooxTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer\u2019s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which app should I use on ${d.short}?`,
          a: 'Apps change quickly, so the [FooxTV team](/contact/) names one that runs well on your exact model right now. Ask on WhatsApp at any time.',
        },
        {
          q: `Is ${d.short} included in my plan, alongside my other devices?`,
          a: 'Yes. Install the player on every device you own. How many of them stream together is set by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
