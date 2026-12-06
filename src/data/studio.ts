export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const IMG = {
  bride: 'assets/aistudio/bride_768947ca.jpg',
  artist: 'assets/aistudio/artist-trisha_e9294a82.jpg',
  mehendi: 'assets/aistudio/mehendi_7a532fd3.jpg',
  makeup: 'assets/aistudio/makeup_fae24b6a.jpg',
  draping: 'assets/aistudio/draping_25f72a7c.jpg',
  shoot: 'assets/aistudio/bridal-shoot_6916c5e6.jpg',
  why1: 'assets/aistudio/image_90e22439.png',
  why2: 'assets/aistudio/image_6cdf589d.png',
  why3: 'assets/aistudio/image_8a0f5deb.png',
  studioCollage: 'assets/aistudio/image_b3e1717e.png',
  mehendiArabic: 'assets/aistudio/image_fa6040e4.png',
  mehendiTraditional: 'assets/aistudio/image_0bf978e4.png',
  mehendiMinimal: 'assets/aistudio/image_0798bd30.png',
  mehendiFloral: 'assets/aistudio/image_80231a94.png',
  mehendiBridalFull: 'assets/aistudio/image_fe5d4c53.png',
  mehendiFeet: 'assets/aistudio/image_7cb6c322.png',
  mehendiBridesmaid: 'assets/aistudio/image_e0eb8bd9.png',
  makeupHd: 'assets/aistudio/image_ff54a892.png',
  makeupAirbrush: 'assets/aistudio/image_a14bfa2f.png',
  makeupDewy: 'assets/aistudio/image_9bbfe2f8.png',
  makeupMatte: 'assets/aistudio/image_95a53400.png',
  makeupMinimal: 'assets/aistudio/image_4303b0f6.png',
  makeupSoftGlam: 'assets/aistudio/image_ed41cec4.png',
  makeupFullGlam: 'assets/aistudio/image_a20f0e4e.png',
  drapeMadisar: 'assets/aistudio/image_4a6b979f.png',
  drapeKerala: 'assets/aistudio/image_a191cf07.png',
  drapeDouble: 'assets/aistudio/image_a5b4779b.png',
  drapeButterfly: 'assets/aistudio/image_c33c6575.png',
  drapeCape: 'assets/aistudio/image_2f39fa99.png',
  drapeMermaid: 'assets/aistudio/image_b228b593.png',
  drapeBelted: 'assets/aistudio/image_ad911097.png',
  drapeLehenga: 'assets/aistudio/image_3316eda8.png',
  drapeDhoti: 'assets/aistudio/image_755eda81.png',
  photoWedding: 'assets/aistudio/image_74bff7f3.png',
  photoOutdoor: 'assets/aistudio/image_89fa4c8a.png',
  photoPortrait: 'assets/aistudio/image_481f3679.png',
  photoGettingReady: 'assets/aistudio/image_a4104fe2.png',
  photoDetails: 'assets/aistudio/image_d2c3810b.png',
  photoFilms: 'assets/aistudio/image_4636e126.png',
  photoEditorial: 'assets/aistudio/image_3bcda329.png',
  brideStory: 'assets/aistudio/image_f090260c.png',
  logo: 'assets/logo-outline.png',
  brideStory2: 'assets/aistudio/image_6424bf5c.png',
  brideStory3: 'assets/aistudio/image_ae588b63.png',
  brideStory4: 'assets/aistudio/image_0e847792.png',
  journalMakeupPrep: 'assets/aistudio/image_51d542ad.png',
  journalMehendi: 'assets/aistudio/image_8883b0d2.png',
  journalDraping: 'assets/aistudio/image_56bca46f.png',
  journalBridalCare: 'assets/aistudio/image_49d8fdbe.png',
  journalJewelleryHair: 'src/assets/images/bridal_jewellery_hair_1796544780726.jpg',
  journalMorningTimeline: 'src/assets/images/bridal_morning_timeline_1796544780926.jpg',
} as const;

export const STUDIO = {
  name: 'BRIDAL GLOW STUDIO',
  caption: 'Where Every Bride Becomes a Masterpiece',
  artist: 'Trisha',
  phone: '+91 90000 00000',
  wa: '919000000000',
  email: 'trisha@bridalglowstudio.com',
  insta: 'https://instagram.com/yourhandle',
  location: 'Chennai, Tamil Nadu',
  tagline: 'Four ways to feel unforgettable.',
  experience: '',
  training: '',
  artistImg: IMG.artist,
  acceptingTrials: true,
  bookedDates: [2, 3, 6, 9, 10, 13, 17, 20, 24].map((n) =>
    toIsoDate(new Date(Date.now() + n * 864e5)),
  ),
};

const PAL = [
  ['6B3541', 'B39A5B'],
  ['F1E8DA', '6B3541'],
  ['B39A5B', '5A2B36'],
  ['5A2B36', 'E9DCD3'],
  ['8A5A64', 'F6F1E9'],
];

export function placeholderSvg(label: string, i = 0): string {
  const [bg, fg] = PAL[i % 5];
  let petals = '';
  for (let k = 0; k < 12; k++) {
    petals += `<g transform="rotate(${k * 30} 300 330)"><ellipse cx="300" cy="225" rx="20" ry="78" fill="none" stroke="#${fg}" stroke-width="2"/></g>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><rect width="600" height="750" fill="#${bg}"/>${petals}<circle cx="300" cy="330" r="36" fill="#${fg}" opacity=".85"/><circle cx="300" cy="330" r="150" fill="none" stroke="#${fg}" stroke-width="1.5"/><circle cx="300" cy="330" r="200" fill="none" stroke="#${fg}" stroke-width="1" stroke-dasharray="3 9"/><text x="300" y="650" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#${fg}">${label.replace(/&/g, 'and')}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export interface LookItem {
  n: string;
  d: string;
  img?: string;
}

export interface ServiceDef {
  nav: string;
  title: string;
  way: string;
  lab: string;
  img: string;
  kick?: string;
  h: [string, string];
  blurb: string;
  sub: string;
  cats: Record<string, LookItem[]>;
}

export type ServiceKey = 'mehendi' | 'makeup' | 'drape' | 'photo';

const parseItems = (entries: string[]): LookItem[] =>
  entries.map((s) => {
    const [n, d, img] = s.split('::');
    return { n, d: d || '', img };
  });

export const SERVICES: Record<ServiceKey, ServiceDef> = {
  mehendi: {
    nav: 'Mehendi',
    title: 'Mehendi',
    way: 'Lines of love',
    lab: 'Tradition / Detail',
    img: IMG.mehendi,
    h: ['Draw the', 'right story.'],
    blurb:
      'Intricate stories, drawn slowly and with intention, from the first engagement ceremony to the last wedding ritual.',
    sub: 'Every design carries a little of you. Choose a style and we will shape it around your outfit and your story.',
    cats: {
      Arabic: parseItems([
        `Arabic::Flowing vines and open spaces that feel light and graceful.::${IMG.mehendiArabic}`,
      ]),
      Traditional: parseItems([
        `Traditional::Peacocks, paisleys and temple-inspired motifs, filled with detail.::${IMG.mehendiTraditional}`,
      ]),
      Minimal: parseItems([
        `Minimal::Fine, quiet lines for a modern look that lets your hands breathe.::${IMG.mehendiMinimal}`,
      ]),
      Floral: parseItems([
        `Floral::Roses, jasmine and leafy trails that curl around the wrist.::${IMG.mehendiFloral}`,
      ]),
      'Bridal Full Hand': parseItems([
        `Bridal Full Hand::Detailed work from fingertips to forearm, built to be remembered.::${IMG.mehendiBridalFull}`,
      ]),
      'Feet Mehendi': parseItems([
        `Feet Mehendi::Delicate borders and patterns that frame the anklets.::${IMG.mehendiFeet}`,
      ]),
      Bridesmaid: parseItems([
        `Bridesmaid::Matching or coordinated designs for the women beside you.::${IMG.mehendiBridesmaid}`,
      ]),
    },
  },
  makeup: {
    nav: 'Makeup',
    title: 'Makeup',
    way: 'Your most luminous self',
    lab: 'Light / Glow',
    img: IMG.makeup,
    h: ['Your most', 'luminous self.'],
    blurb:
      'Skin that looks like skin, eyes that hold the light, and a finish that lasts through every ritual.',
    sub: 'Makeup planned around your skin, your outfit and the lighting of your day, and tried in advance at your free trial.',
    cats: {
      'HD Makeup': parseItems([
        `HD Makeup::Smooth, camera-ready coverage that looks natural in close-ups and flash.::${IMG.makeupHd}`,
      ]),
      'Airbrush Makeup': parseItems([
        `Airbrush Makeup::A fine, even mist of makeup for a light, flawless-looking base.::${IMG.makeupAirbrush}`,
      ]),
      'Dewy / Glowy': parseItems([
        `Dewy / Glowy::A fresh, luminous finish, like healthy skin lit from within.::${IMG.makeupDewy}`,
      ]),
      Matte: parseItems([
        `Matte::A soft, shine-free finish that suits oily skin and long ceremonies.::${IMG.makeupMatte}`,
      ]),
      'Minimal / Natural': parseItems([
        `Minimal / Natural::Skin-like and barely there, enhancing what you already have.::${IMG.makeupMinimal}`,
      ]),
      'Soft Glam': parseItems([
        `Soft Glam::Defined eyes and lips with a blended, softly polished finish.::${IMG.makeupSoftGlam}`,
      ]),
      'Full Glam': parseItems([
        `Full Glam::Bold, sculpted and dramatic, made for the evening and the camera.::${IMG.makeupFullGlam}`,
      ]),
    },
  },
  drape: {
    nav: 'Draping',
    title: 'Draping',
    way: 'The art of fold',
    lab: 'Fold / Flow',
    img: IMG.draping,
    kick: 'The poetry of pleating',
    h: ['Every drape has a', 'point of view.'],
    blurb:
      'A saree is a story told in folds. We pleat in advance and drape on the day so it sits well and moves with you.',
    sub: 'Find your perfect drape. Pick a category, then the style that feels like you.',
    cats: {
      Traditional: parseItems([
        `Madisar::Classic nine-yard drape pleated neatly for traditional ceremonies.::${IMG.drapeMadisar}`,
        `Kerala::Graceful ivory and gold kasavu saree draping with crisp pleats.::${IMG.drapeKerala}`,
      ]),
      Trending: parseItems([
        `Double Saree::Two complementary sarees layered together for a rich, regal silhouette.::${IMG.drapeDouble}`,
        `Butterfly::Soft, fanned pallu pleats that create a light, sculpted drape.::${IMG.drapeButterfly}`,
      ]),
      Designer: parseItems([
        `Cape::An effortless saree silhouette finished with a flowing statement cape.::${IMG.drapeCape}`,
        `Mermaid::Fitted pleats that flare at the hem for an elongated reception look.::${IMG.drapeMermaid}`,
      ]),
      Reception: parseItems([
        `Belted::Structured pleats secured with a waist belt so you move freely all evening.::${IMG.drapeBelted}`,
        `Lehenga::Draped like a flared lehenga skirt with a classic pinned pallu.::${IMG.drapeLehenga}`,
      ]),
      Modern: parseItems([
        `Dhoti::Contemporary pleated drape with clean lines and easy movement.::${IMG.drapeDhoti}`,
      ]),
    },
  },
  photo: {
    nav: 'Bridal Shoots',
    title: 'Bridal Shoots',
    way: 'Moments worth remembering',
    lab: 'Bridal / Frame',
    img: IMG.shoot,
    h: ['Moments worth', 'remembering.'],
    blurb:
      'From the beginning of your love story to its most beautiful milestones, we capture the bride as she truly is.',
    sub: 'A bridal photoshoot to keep the look, the jewellery and the emotion of your wedding.',
    cats: {
      'Bridal Portrait': parseItems([
        `Bridal Portrait::Your full bridal look, framed with care in beautiful light.::${IMG.photoPortrait}`,
      ]),
      'Getting Ready': parseItems([
        `Getting Ready::The quiet, in-between moments before the ceremony begins.::${IMG.photoGettingReady}`,
      ]),
      'Details & Jewellery': parseItems([
        `Details & Jewellery::Mehendi, jewellery and silk, photographed up close.::${IMG.photoDetails}`,
      ]),
      'Wedding Moments': parseItems([
        `Wedding Moments::Candid rituals, joyful entries and heartfelt family moments as they unfold.::${IMG.photoWedding}`,
      ]),
      'Bridal Films': parseItems([
        `Bridal Films::Cinematic wedding films and reels capturing movement, music and emotion.::${IMG.photoFilms}`,
      ]),
      'Outdoor Bridal Photoshoot': parseItems([
        `Outdoor Bridal Photoshoot::Natural daylight portraits framed against gardens, architecture and open skies.::${IMG.photoOutdoor}`,
      ]),
      'Editorial & Glamour Shoot': parseItems([
        `Editorial & Glamour Shoot::High-fashion lighting and sculpted poses that showcase your look like a magazine cover.::${IMG.photoEditorial}`,
      ]),
    },
  },
};

export const GENERIC_DESC = 'Tell us how this suits you and your occasion.';

export type WishlistCategory =
  | 'Makeup'
  | 'Mehendi'
  | 'Draping'
  | 'Photoshoot';

export const WISHLIST_CATEGORY_MAP: Record<ServiceKey, WishlistCategory> = {
  makeup: 'Makeup',
  mehendi: 'Mehendi',
  drape: 'Draping',
  photo: 'Photoshoot',
};

export interface StudioLookEntry {
  k: string;
  svcKey: ServiceKey;
  svcNav: string;
  wishlistCategory: WishlistCategory;
  subCategory: string;
  n: string;
  d: string;
  img: string;
}

export const ALL_STUDIO_LOOKS: StudioLookEntry[] = (
  Object.entries(SERVICES) as [ServiceKey, ServiceDef][]
).flatMap(([svcKey, svc]) =>
  Object.entries(svc.cats).flatMap(([subCategory, items]) =>
    items.map((item, idx) => ({
      k: `${svcKey}|${item.n}`,
      svcKey,
      svcNav: svc.nav,
      wishlistCategory: WISHLIST_CATEGORY_MAP[svcKey],
      subCategory,
      n: item.n,
      d: item.d || GENERIC_DESC,
      img: item.img || placeholderSvg(item.n, idx),
    })),
  ),
);

export function resolveStudioLook(k: string, svc: string, n: string): StudioLookEntry {
  const byKey = ALL_STUDIO_LOOKS.find((item) => item.k === k);
  if (byKey) return byKey;

  const byName = ALL_STUDIO_LOOKS.find(
    (item) => item.n.toLowerCase() === n.toLowerCase(),
  );
  if (byName) return byName;

  const svcLower = svc.toLowerCase();
  const svcKey: ServiceKey = svcLower.includes('mehendi')
    ? 'mehendi'
    : svcLower.includes('drap')
      ? 'drape'
      : svcLower.includes('shoot') || svcLower.includes('photo')
        ? 'photo'
        : 'makeup';

  return {
    k,
    svcKey,
    svcNav: SERVICES[svcKey].nav,
    wishlistCategory: WISHLIST_CATEGORY_MAP[svcKey],
    subCategory: svc || SERVICES[svcKey].nav,
    n,
    d: GENERIC_DESC,
    img: SERVICES[svcKey].img,
  };
}

export const PKG_SERVICES = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Reception Makeup',
  'Party & Guest Makeup',
  'Bridesmaid Makeup',
  'Mehendi',
  'Saree Pre-Pleating',
  'Saree Draping',
  'Bridal Shoots',
];

export interface ReviewItem {
  n: string;
  ev: string;
  q: string;
  img: string;
  sample: boolean;
}

export const REVIEWS: ReviewItem[] = [
  {
    n: 'Ananya R.',
    ev: 'Wedding',
    q: 'From my free trial to the moment I stepped into the mandap, I felt completely calm, heard, and effortlessly like myself.',
    img: IMG.brideStory,
    sample: false,
  },
  {
    n: 'Kavya M.',
    ev: 'Bridal Makeup & Styling',
    q: 'My makeup felt so light on the skin yet photographed like a dream from early morning rituals until late evening.',
    img: IMG.brideStory2,
    sample: false,
  },
  {
    n: 'Meera K.',
    ev: 'Kanjeevaram & Soft Glam',
    q: 'Trisha understood my exact vision—soft glowing skin, neatly pinned temple jewellery, and a timeless look that never felt overdone.',
    img: IMG.brideStory3,
    sample: false,
  },
  {
    n: 'Divya N.',
    ev: 'Bridal Mehendi & Draping',
    q: 'The bridal mehendi stained so rich and dark, and my silk saree drape stayed flawless through hours of rituals and dancing.',
    img: IMG.brideStory4,
    sample: false,
  },
  {
    n: 'Priya S.',
    ev: 'Saree Draping',
    q: 'My silk saree felt weightless and stayed crisp from the morning muhurtham all the way through the evening reception.',
    img: IMG.draping,
    sample: false,
  },
];

export interface BlogPost {
  t: string;
  c: string;
  img: string;
  b: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    t: 'Before Your Wedding Day: Makeup Preparation',
    c: 'Makeup',
    img: IMG.journalMakeupPrep,
    b: [
      'Book your trial about a month before the wedding so there is time to adjust the look.',
      'Bring photos of looks you like, plus your outfit and jewellery details.',
      'In the final week, avoid new products or treatments you have not tried before.',
      'Sleep well and drink plenty of water the night before.',
    ],
  },
  {
    t: 'Choosing Mehendi Designs for Your Wedding',
    c: 'Mehendi',
    img: IMG.journalMehendi,
    b: [
      'Decide between traditional, Arabic, floral or minimal styles.',
      'Detailed designs take longer, so plan your time.',
      'Apply a day or two before the wedding so the colour can develop.',
      "Follow your artist's care advice for the first hours.",
    ],
  },
  {
    t: 'Saree Draping and Pre-Pleating Tips',
    c: 'Draping',
    img: IMG.journalDraping,
    b: [
      'Choose your blouse, petticoat and footwear before the session.',
      'Pre-pleating keeps pleats even and saves time on the day.',
      'Tell us if you will sit or move a lot so the drape stays secure and comfortable.',
      'Carry a few extra safety pins.',
    ],
  },
  {
    t: 'Making Your Bridal Look Last All Day',
    c: 'Bridal Care',
    img: IMG.journalBridalCare,
    b: [
      'Good skin prep gives makeup a stable base.',
      'Setting products help through long ceremonies.',
      'Keep blotting sheets and a small touch-up kit with a helper.',
      'Dab, do not rub, if you need to wipe your face.',
    ],
  },
  {
    t: 'Pairing Bridal Jewellery, Hairstyles & Gajra',
    c: 'Jewellery & Hair',
    img: IMG.journalJewelleryHair,
    b: [
      'Decide your neckline height and choker spacing before choosing your hairstyle.',
      'Fresh jasmine and mullai flowers stay luminous longer when misted lightly and kept cool until pinning.',
      'Bring your maang tikka, oddiyanam and jhumkas to the trial so hair volume frames every piece evenly.',
      'Balance heavy temple necklaces with clean, sculpted eye and lip tones so nothing competes.',
    ],
  },
  {
    t: 'Planning a Calm Wedding Morning Timeline',
    c: 'Planning',
    img: IMG.journalMorningTimeline,
    b: [
      'Start getting ready at least three hours before your muhurtham or portrait slot so nothing feels rushed.',
      'Steam and pre-pleat your silk saree the evening before and lay out pins, bangles and blouse hooks together.',
      'Keep a quiet room for just the bride, makeup artist and one close helper during hair and draping.',
      'Build twenty buffer minutes for natural-light bridal portraits before stepping into the mandap.',
    ],
  },
];

export const FAQS: [string, string][] = [
  [
    'Can I bring a reference image?',
    'Yes. Send it on WhatsApp or bring it to your trial. We will tell you honestly how closely it can suit your skin, outfit and timing.',
  ],
  [
    'Are prices listed online?',
    'Prices depend on the look, the number of people, location and date, so we share a custom quote after you enquire.',
  ],
  [
    'Do you style family and guests?',
    'Yes. Tell us how many people need styling and which services, and we will confirm what we can arrange for your date.',
  ],
  [
    'How does a date enquiry work?',
    'Pick a date on the calendar or message us your date on WhatsApp. We check our diary and reply to confirm. A request is not a confirmed booking until we confirm it.',
  ],
];

export interface WhyItem {
  s: string;
  t: string;
  k: string;
  p: string;
  l: string[];
  img: string;
}

export const WHY_ITEMS: WhyItem[] = [
  {
    s: '✿',
    t: 'Your trial is on us',
    k: 'A complimentary trial before the big day',
    p: 'A complimentary trial, so you see your look before the day and arrive sure of it.',
    l: [
      'See and adjust your look, no pressure',
      'Bring your outfit, jewellery and references',
      'Ask every question you have',
    ],
    img: IMG.why1,
  },
  {
    s: '✦',
    t: 'Experience',
    k: 'Close attention to every detail',
    p: "Bridal beauty is detail work, and we treat every bride's day that way.",
    l: [
      'Close attention to every detail',
      'Calm, unhurried preparation',
      'Looks planned around the full day',
    ],
    img: IMG.why2,
  },
  {
    s: '❖',
    t: 'Personalized customization',
    k: 'Nothing copied from a catalogue',
    p: 'Each look is shaped around you, never copied from a catalogue.',
    l: [
      'Your preferences and outfit',
      'Your skin needs',
      'Your event and wedding theme',
    ],
    img: IMG.why3,
  },
];

export const NAV_ITEMS: {
  key: string;
  label: string;
  subLabel?: string;
  sub?: boolean;
}[] = [
  { key: 'home', label: 'Home', subLabel: 'Your bridal journey begins here' },
  { key: 'services', label: 'Our Artistry', subLabel: 'Explore our bridal services' },
  { key: 'mehendi', label: SERVICES.mehendi.nav, sub: true },
  { key: 'makeup', label: SERVICES.makeup.nav, sub: true },
  { key: 'drape', label: SERVICES.drape.nav, sub: true },
  { key: 'photo', label: SERVICES.photo.nav, sub: true },
  {
    key: 'stories',
    label: 'Real Brides, Real Stories',
    subLabel: 'Love stories and bridal transformations',
  },
  {
    key: 'builder',
    label: 'Create Your Bridal Experience',
    subLabel: 'Discover your perfect combination',
  },
  {
    key: 'blog',
    label: 'The Bridal Journal',
    subLabel: 'Tips, trends and wedding inspiration',
  },
  {
    key: 'saved',
    label: 'My Bridal Wishlist',
    subLabel: 'Your saved looks and inspirations',
  },
  {
    key: 'contact',
    label: "Let's Connect",
    subLabel: 'We would love to hear from you',
  },
];

export function waLink(message: string): string {
  return `https://wa.me/${STUDIO.wa}?text=${encodeURIComponent(message)}`;
}

export const WA_HELLO = `Hello ${STUDIO.name}, `;

export function formatDisplayDate(isoStr: string): string {
  return new Date(`${isoStr}T00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
