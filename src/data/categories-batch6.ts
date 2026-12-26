import type { Difficulty } from '../types';

const phrases = (text: string): string[] => text.trim().split(/\s*\|\s*/);

export const brandsLogosPhrases = {
  family: phrases(`
    McDonald's | Burger King | KFC | Subway | Pizza Hut | Domino's | Taco Bell | Starbucks | Krispy Kreme | Dunkin' |
    Coca-Cola | Pepsi | Sprite | Fanta | Dr Pepper | Gatorade | Red Bull | Mountain Dew | 7Up | Capri-Sun |
    Oreo | Kit Kat | Snickers | M&M's | Skittles | Twix | Reese's | Nutella | Pringles | Doritos |
    Lay's | Cheetos | Pop-Tarts | Cheerios | Hershey's | Haribo | Kinder | Jell-O | Ferrero Rocher | Ben & Jerry's |
    Walmart | Target | Costco | IKEA | Home Depot | Best Buy | Walgreens | CVS | Aldi | Trader Joe's |
    Amazon | Google | YouTube | Netflix | Spotify | TikTok | Instagram | Facebook | Snapchat | Pinterest |
    Apple | Samsung | Microsoft | Sony | Nintendo | LEGO | Mattel | Hasbro | Crayola | Nerf |
    Nike | Adidas | Puma | Converse | Vans | Crocs | New Balance | Skechers | Under Armour | The North Face |
    Colgate | Oral-B | Crest | Dove | Nivea | Vaseline | Gillette | Old Spice | Head & Shoulders | Listerine |
    FedEx | UPS | DHL | Visa | Mastercard | PayPal | American Express | Shell | BP | 7-Eleven
  `),
  'brain-burn': phrases(`
    Wendy's | Five Guys | Chipotle | Popeyes | Chick-fil-A | Panda Express | Shake Shack | Dairy Queen | Baskin-Robbins | Cinnabon |
    Nutri-Grain | Quaker Oats | Betty Crocker | Hamburger Helper | Campbell's | Heinz | Hellmann's | Philadelphia Cream Cheese | Babybel | Land O'Lakes |
    Chobani | Yoplait | Häagen-Dazs | Breyers | Dole | Del Monte | Ocean Spray | Tropicana | Minute Maid | Welch's |
    Toblerone | Lindt | Cadbury | Milka | Biscoff | Ritz | Goldfish Crackers | Cheez-It | Tostitos | Takis |
    Dr. Martens | Birkenstock | Timberland | Fila | ASICS | Salomon | Merrell | Columbia Sportswear | REI | Lululemon |
    Samsonite | JanSport | Eastpak | Tupperware | Rubbermaid | Pyrex | Le Creuset | KitchenAid | Cuisinart | OXO |
    Bosch | Dyson | SharkNinja | Whirlpool | Miele | Electrolux | De'Longhi | Duracell | Energizer | WD-40 |
    Sharpie | Post-it | Bic | Paper Mate | Faber-Castell | Staedtler | Pentel | Scotch Tape | Elmer's | Swiffer |
    Lush | The Body Shop | Bath & Body Works | CeraVe | Neutrogena | Cetaphil | Aquaphor | Burt's Bees | Carmex | ChapStick |
    Reddit | Discord | Twitch | LinkedIn | Wikipedia | Etsy | eBay | DoorDash | Airbnb | TripAdvisor
  `),
  genius: phrases(`
    Meiji Chocolate | Calbee | Glico | Lotte | Orion Confectionery | Want Want | Nissin | Nongshim | Kikkoman | Mizkan |
    Lee Kum Kee | S&B Foods | Tajín | La Costeña | Valentina Hot Sauce | Cholula | El Yucateco | Goya Foods | Maseca | Herdez |
    Amul | Parle | Haldiram's | Patak's | Sharwood's | MDH | Weetabix | Jordans Cereals | Dorset Cereals | McVitie's |
    Walkers Shortbread | LU Biscuits | Bahlsen | Loacker | Balocco | Mulino Bianco | Jules Destrooper | St Michel | Bonne Maman | Hero Jam |
    Valrhona | Guittard | Ghirardelli | Leonidas Chocolates | Neuhaus | Côte d'Or | Fazer | Marabou | Ritter Sport | Tony's Chocolonely |
    Bundaberg Brewed Drinks | Bickford's | Fentimans | Fever-Tree | Sanpellegrino | Orangina | Appletiser | Jarritos | Inca Kola | Guaraná Antarctica |
    Mercadona | Carrefour | Auchan | E.Leclerc | Sainsbury's | Waitrose | Ocado | Edeka | Kaufland | Colruyt |
    Zwilling | Wüsthof | Victorinox | Opinel | Laguiole en Aubrac | Fiskars | Rösle | Staub | Emile Henry | Mauviel |
    Kaweco | Caran d'Ache | Rhodia | Clairefontaine | Leuchtturm1917 | Blackwing | Tombow | Kuretake | Uni-ball | Maruman |
    Bialetti | Hario | Chemex | Comandante | Baratza | Bodum | Villeroy & Boch | Arabia Finland | Iittala | Royal Copenhagen
  `),
} satisfies Record<Difficulty, string[]>;

export const internetSocialMediaPhrases = {
  family: phrases(`
    Hashtag | Emoji | Meme | Comment Section | Like Button | Follow Button | Block Button | Username | Profile Picture | Bio |
    Website | Homepage | Search Engine | Hyperlink | Browser Tab | Bookmark | Address Bar | Download Button | Upload Button | Refresh Button |
    Email Attachment | Spam Folder | Inbox | Mailing List | Reply All | Unsubscribe Link | Email Draft | Login Page | Security Question | Privacy Settings |
    Viral Video | Livestream | Video Tutorial | Reaction Video | Unboxing Video | Vlog | Podcast | Fan Edit | Story Post | Photo Dump |
    News Feed | Friend Request | Direct Message | Profile Link | Status Update | Tagged Photo | Pinned Post | Shared Post | New Follower | Verified Badge |
    Text Post | Sticker Pack | Voice Message | Read Receipt | Typing Indicator | Online Status | Video Filter | Autoplay | Dark Mode | Private Account |
    Online Poll | Chat Room | Discussion Forum | Blog | Fan Page | Online Petition | Online Review | Star Rating | Help Center | Frequently Asked Questions |
    Checkout Button | Coupon Code | Free Trial | Paywall | Ad Banner | Pop-up Ad | Sponsored Post | Product Link | Online Auction | Wish List |
    Shout-out | Spoiler Warning | Content Warning | Clickbait | Account Suspension | Catfish Profile | Fake News | Giveaway Post | Influencer | Fan Account |
    Online Dating Profile | Online Form | Profile Banner | Comment Reply | Notification Bell | Unread Messages | Site Menu | Video Thumbnail | Channel Trailer | Search Results
  `),
  'brain-burn': phrases(`
    Doomscrolling | Lurking | Oversharing | Vagueposting | Humblebragging | Rage Bait | Poe's Law | Sealioning | Dogpiling | Subtweeting |
    Ratioed | Quote Post | Cross-posting | Thread | AMA | Throwaway Account | Username Squatting | Bot Account | Friend Limit | Roleplay Account |
    Shadowban | Comment Moderation | Rate Limiting | Community Guidelines | Content Strike | Ban Appeal | Keyword Filter | Report Queue | Auto-Moderation | Age Gate |
    Parasocial Relationship | Echo Chamber | Algorithmic Feed | Livestream Raid | Fandom Wiki | Webcomic | Playlist Swap | Watch Party | Stream Sniping | Emote Wall |
    Backlink | Landing Page | Web Directory | Domain Name | Browser Extension | URL Shortener | 404 Page | Browser Cookie | Private Browsing | Referrer Traffic |
    Search Autocomplete | Email Alias | Browser Cache | Online Footprint | Delivery Failure Notice | Data Breach Notice | Phishing Email | Spam Trap | Spoofed Sender | Public Wi-Fi Portal |
    Affiliate Marketing | Creator Fund | Embargo | Ad Blocker | Creator Dashboard | Digital Tip Jar | Paid Subscription | Ad Impression | Click-Through Rate | Conversion Tracking |
    View Count | Watch Time | Audience Retention | Follower Milestone | Audience Demographics | Channel Membership | Creator Collaboration | Scheduled Post | Carousel Post | Geotag |
    Trending Topic | Social Listening | Slow Mode | Context Label | Flounce Post | Deepfake Video | Image Macro | Reaction GIF | Meme Template | Copypasta |
    Fan Translation | Online Zine | Newsletter Archive | Blogroll | Guest Post | Link in Bio | Thread Hijacking | Inbox Zero | Chain Email | Internet Challenge
  `),
  genius: phrases(`
    Eternal September | Webring | Online Guestbook | Internet Relay Chat | Usenet Newsgroup | Bulletin Board System | Anonymous Imageboard | Personal Web Shrine | Linklog | Netiquette |
    Gish Gallop | Concern Trolling | Reply Guy | Main Character of the Day | Context Collapse | Networked Public | Ambient Awareness | Online Disinhibition Effect | Social Graph | Lateral Reading |
    Astroturfing | Brigading | Ban Evasion | Keyword Cannibalization | Hashtag Hijacking | Contextual Integrity | Link Rot | Dead Internet Theory | Content Farm | Scraper Site |
    Fediverse | Instance Moderation | Defederation | Remote Follow | Local Timeline | Domain Blocklist | Community Fork | Federation Lag | Open Registration | Invite-Only Community |
    Breadcrumb Navigation | Canonical URL | Orphan Page | Doorway Page | Link Farm | Crawl Budget | Webmention | Pingback | Really Simple Syndication | OPML Subscription List |
    Dark Social | Attribution Window | UTM Parameters | Frequency Capping | Programmatic Advertising | Viewability | Brand Safety | Contextual Advertising | Lookalike Audience | Cookie Consent Banner |
    Reverse Image Search | Link Unfurling | Digital Watermark | Content Provenance | Media Fingerprinting | Image Description | ASCII Signature | Algospeak | Digital Memorial Page | Archival Capture |
    Copyfraud | Copyright Takedown | Counter-Notice | Safe Harbor | Platform Enshittification | Right to Be Forgotten | EU Digital Services Act | Data Portability | Appeal Window | Transparency Report |
    Proof of Humanity | Trust and Safety | Contributor Covenant | Search Delisting | Newsletter Deliverability | Online Mutual Aid | Live Chat Replay | Embedded Livestream | Content Syndication | Platform Vernacular |
    Thread Necromancy | Net Art | Segmented Newsletter | Dark Post | Engagement Pod | Follow Train | Universal Edit Button | Kill File | Mail Digest | Hampster Dance
  `),
} satisfies Record<Difficulty, string[]>;
