/** Marketing content blocks. Every claim in this file must stay accurate for FooxTV. */

/**
 * Content sections (homepage explorer + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Home leagues, continental cup nights and international breaks. Kick-off times appear in the guide well before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'League packages and separate game channels, so one fixture stays easy to find on a night with a dozen games on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, boxing cards and MMA events live in their own groups, easy to open the minute they start.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Recent releases, classics and genre shelves inside the 200,000+ title VOD library, each with artwork and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Choose a show, choose a season, press play. Begin at episode one or carry on from where you stopped last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf of 4K titles', text: 'Ultra HD titles and channels sit together, with Full HD copies nearby for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels that run day and night, from the early bulletin to breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, listed city by city with the current show and the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, cooking and music', text: 'Travel, food, nature, reality and music channels for the evenings when no big match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children\u2019s channels', text: 'Cartoons and kids\u2019 programming have their own groups, and most player apps can hide the adult categories.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly films in the on-demand library, ready for a lazy Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Home TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for households that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send the WhatsApp message', text: 'The button opens a ready-typed message. When payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) comes back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install and press play', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list appears. If you get stuck, a person is online.', href: '/installation/', cta: 'Browse the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/player): top bar cropped, upscaled to
 * 1920px wide and served without re-compression. Captions describe only what
 * is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: 'Films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'fx-netflix-movies': [1920, 963], 'fx-abc-local': [1920, 967], 'fx-uk-sports-list': [1920, 961],
  'fx-cbs-news-feed': [1920, 965], 'fx-nbc-stations': [1920, 965], 'fx-nfl-replay': [1920, 968],
  'fx-mlb-package': [1920, 958], 'fx-nba-package': [1920, 961], 'fx-news-network': [1920, 961],
  'fx-mercy-film': [1920, 961], 'fx-spiderman-film': [1920, 957], 'fx-snoopy-kids': [1920, 955],
  'fx-outcome-drama': [1920, 956],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 960];

export const screens = [
  { id: 'nfl', cat: 'sport', tag: 'NFL', image: S('fx-nfl-replay'), title: 'A football replay with its channel list', text: 'A numbered group of replay channels on the left and a game playing in the window, with the score and clock in the corner.' },
  { id: 'movies-shelf', cat: 'vod', tag: 'Movies', image: S('fx-netflix-movies'), title: 'A poster shelf of films', text: 'Rows of film artwork with year and rating, next to a long column of other movie categories.' },
  { id: 'uk-sports', cat: 'sport', tag: 'Football', image: S('fx-uk-sports-list'), title: 'Sports channels and a live match', text: 'A list of sports channels with start times underneath each name and a football match on air in the player.' },
  { id: 'nba', cat: 'sport', tag: 'Basketball', image: S('fx-nba-package'), title: 'One channel for each basketball game', text: 'A package of basketball channels, with a summer-league game and its scoreboard playing live.' },
  { id: 'abc', cat: 'live', tag: 'Networks', image: S('fx-abc-local'), title: 'Local stations of a big network', text: 'Regional stations listed city by city, with a guide message where a channel has no programme data.' },
  { id: 'mlb', cat: 'sport', tag: 'Baseball', image: S('fx-mlb-package'), title: 'Baseball games listed one by one', text: 'Channels named after each fixture and first pitch, with a pitcher shown in the live window.' },
  { id: 'cbs', cat: 'live', tag: 'News', image: S('fx-cbs-news-feed'), title: 'Network stations with a live news feed', text: 'A column of regional stations on the left and a breaking-news picture playing in the main window.' },
  { id: 'mercy', cat: 'vod', tag: 'Film', image: S('fx-mercy-film'), title: 'A film open in the player', text: 'The on-demand player with its category list, copy-stream button and a progress bar below the picture.' },
  { id: 'nbc', cat: 'live', tag: 'Local TV', image: S('fx-nbc-stations'), title: 'Another network, city by city', text: 'Stations from several cities in one group, each showing its current programme beside a live outdoor scene.' },
  { id: 'spiderman', cat: 'vod', tag: '4K film', image: S('fx-spiderman-film'), title: 'Films from the 4K category', text: 'A film playing from the 4K movies group, with the category list kept open on the left.' },
  { id: 'news-net', cat: 'live', tag: 'Drama & news', image: S('fx-news-network'), title: 'A network group with a drama on air', text: 'A network category with its stations and a drama scene in the window, plus the programme timeline underneath.' },
  { id: 'snoopy', cat: 'vod', tag: 'Kids', image: S('fx-snoopy-kids'), title: 'Children\u2019s titles in the library', text: 'An animated title playing from a kids\u2019 category, one of many family groups in the on-demand part.' },
  { id: 'outcome', cat: 'vod', tag: 'Drama', image: S('fx-outcome-drama'), title: 'A drama playing on demand', text: 'A recent drama in the full-size player, with the movie categories listed beside it.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What you see also depends on your device and on [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real TV guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read tonight\u2019s schedule instead of flicking from channel to channel.' },
  { icon: 'devices', title: 'No new hardware needed', text: 'Install a player on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) tells you which suits which app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, films, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on as many devices as you want. The [screen count of your plan](/pricing/) is how many play at the same moment.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A real person checks your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test it first', text: 'Ask for a [free trial](/free-trial/) and see how the picture holds up on your own TV and line before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you try FooxTV on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) shows its length, its screens and its monthly cost. No contract and no hidden add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
