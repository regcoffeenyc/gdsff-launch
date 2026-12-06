// Per-route, per-language metadata used by scripts/prerender.mjs.
// Indexable routes get sitemap entries; noindex routes are prerendered
// (so deep links work) but excluded from search.

export const SITE = 'https://www.gdsff.com'
export const OG_IMAGES = { ka: `${SITE}/og-ka.jpg`, en: `${SITE}/og-en.jpg` }
export const OG_IMAGE = OG_IMAGES.ka
// Bump when a page's content changes; drives <lastmod> in the generated sitemap.
export const LASTMOD = '2026-09-19'

export const routesMeta = {
  '/': {
    lastmod: '2026-12-07',
    ka: {
      title: 'GDSFF | დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაცია',
      description:
        'დინამიური სროლისა და ფუნქციური ფიტნესის ეროვნული ფედერაცია საქართველოში: ღონისძიებების კალენდარი, წევრობა, უსაფრთხოების წესები, დოკუმენტები და კონტაქტი.',
    },
    en: {
      title: 'GDSFF | Georgian Dynamic Shooting & Functional Fitness Federation',
      description:
        'The national federation for dynamic shooting and functional fitness in Georgia: event calendar, membership, safety rules, official documents and contacts.',
    },
  },
  '/about': {
    lastmod: '2026-12-07',
    ka: {
      title: 'ფედერაციის შესახებ: მისია და წესდება | GDSFF',
      description:
        'გაეცანით საქართველოს დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაციის მისიას, წესდებასა და ისტორიას.',
    },
    en: {
      title: 'About the Federation | GDSFF',
      description:
        'The mission, charter and history of the Georgian Dynamic Shooting & Functional Fitness Federation.',
    },
  },
  '/sports': {
    lastmod: '2026-12-07',
    ka: {
      title: 'დინამიური სროლა და ფუნქციური ფიტნესი | GDSFF',
      description:
        'დინამიური სროლა და ფუნქციური ფიტნესი საქართველოში GDSFF-ის ეგიდით: შეჯიბრების ფორმატები, ფიზიკური მომზადება და სპორტსმენის განვითარების გზა.',
    },
    en: {
      title: 'Dynamic Shooting & Functional Fitness in Georgia | GDSFF',
      description:
        'Dynamic shooting and functional fitness in Georgia under GDSFF: match formats, physical preparation and the athlete development pathway.',
    },
  },
  '/leadership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'ხელმძღვანელობა: პრეზიდენტი და დირექტორი | GDSFF',
      description:
        'საქართველოს დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაციის ხელმძღვანელობა: პრეზიდენტი გიორგი გაგნიძე, დირექტორი ანა ფანჩულიძე და უსაფრთხოების ოფიცრები.',
    },
    en: {
      title: 'Leadership: President and Director | GDSFF',
      description:
        'Leadership of the Georgian Dynamic Shooting & Functional Fitness Federation: President Giorgi Gagnidze, Director Ana Panchulidze and the safety officers.',
    },
  },
  '/membership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'გაწევრიანება: წევრობის ონლაინ განაცხადი | GDSFF',
      description:
        'შემოუერთდით GDSFF-ს — წევრობის ონლაინ განაცხადი სპორტსმენებისთვის, კლუბებისა და პარტნიორებისთვის.',
    },
    en: {
      title: 'Membership: Apply Online | GDSFF',
      description:
        'Join GDSFF — online membership application for athletes, clubs and partners in Georgia.',
    },
  },
  '/events': {
    lastmod: '2026-12-07',
    ka: {
      title: 'შეჯიბრებების კალენდარი: დინამიური სროლა და ფიტნესი | GDSFF',
      description:
        'GDSFF-ის შეჯიბრებების კალენდარი საქართველოში — რეიტინგული მატჩები, მსაჯთა კლინიკები, საწვრთნელი ბანაკები და საერთაშორისო ღონისძიებები თარიღებითა და ლოკაციებით.',
    },
    en: {
      title: 'Dynamic Shooting & Functional Fitness Events | GDSFF',
      description:
        'The GDSFF competition calendar in Georgia — ranking matches, officials clinics, training camps and international events, with dates and venues.',
    },
  },
  '/partners': {
    lastmod: '2026-12-07',
    ka: {
      title: 'პარტნიორები, სპონსორები და სასროლეთები | GDSFF',
      description:
        'საქართველოს დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაციის პარტნიორი ორგანიზაციები, სპონსორები და მასპინძელი სასროლეთები.',
    },
    en: {
      title: 'Partners, Sponsors and Host Ranges | GDSFF',
      description:
        'Partner organizations, sponsors and host shooting ranges of the Georgian Dynamic Shooting & Functional Fitness Federation.',
    },
  },
  '/support': {
    ka: {
      title: 'მხარდაჭერა და სპონსორობა | GDSFF',
      description:
        'დაუჭირეთ მხარი GDSFF-ს — სპონსორობა, შემოწირულობები და თანამშრომლობის შესაძლებლობები.',
    },
    en: {
      title: 'Support GDSFF | Sponsorship & Donations',
      description:
        'Support GDSFF — sponsorship, donations and partnership opportunities for shooting sports in Georgia.',
    },
  },
  '/gallery': {
    lastmod: '2026-12-07',
    ka: {
      title: 'სიახლეები და გალერეა | GDSFF',
      description: 'GDSFF-ის ოფიციალური სიახლეები, ICFRA-ს, IDPA-სა და iF3-ის წევრობა და ფოტო-ვიდეო მასალა ფედერაციის ღონისძიებებიდან.',
    },
    en: {
      title: 'News & Gallery | GDSFF',
      description: 'Official GDSFF news — ICFRA, IDPA and iF3 membership announcements — with photos and videos from federation events.',
    },
  },
  '/documents': {
    ka: {
      title: 'წესები და დოკუმენტები | GDSFF',
      description:
        'ოფიციალური დოკუმენტები — წესდება, წევრობის განაცხადი, უსაფრთხოების წესები და რეგლამენტები.',
    },
    en: {
      title: 'Rules, Forms & Official Documents | GDSFF',
      description:
        'Official documents — charter, membership application, safety rules and regulations.',
    },
  },
  '/news/gdsff-joins-idpa': {
    lastmod: '2026-12-07',
    ka: {
      title: 'GDSFF IDPA-ს შეუერთდა — კლუბი CL100829 | GDSFF',
      description:
        'GDSFF ოფიციალურად არის IDPA-ს კლუბი CL100829 თბილისიდან, საქართველო. ფედერაციის ხუთმა ინსტრუქტორმა 2026 წლის 2 ოქტომბერს უსაფრთხოების ოფიცრის სერტიფიკატი მიიღო.',
    },
    en: {
      title: 'GDSFF joins IDPA — club CL100829 | GDSFF',
      description:
        'GDSFF is IDPA-affiliated club CL100829 in Tbilisi, Georgia. Five federation instructors earned IDPA Safety Officer certification on 2 October 2026.',
    },
  },
  '/news/icfra-observer-membership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'საქართველო — ICFRA-ს დამკვირვებელი წევრი | GDSFF',
      description:
        'ICFRA-ს საბჭომ საქართველო დამკვირვებელ წევრად დაამტკიცა; გადაწყვეტილება ფედერაციას 2026 წლის 5 ოქტომბერს ეცნობა. ქვეყანას ICFRA-ში GDSFF წარმოადგენს, თბილისი.',
    },
    en: {
      title: 'Georgia is an ICFRA Observer Member | GDSFF',
      description:
        'The ICFRA Council approved Georgia as an Observer Member; the federation was notified on 5 October 2026. Georgia is represented at ICFRA by GDSFF, Tbilisi.',
    },
  },
  '/news/if3-membership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'GDSFF — iF3-ის წევრი ფედერაცია საქართველოდან | GDSFF',
      description:
        'ფუნქციური ფიტნესის საერთაშორისო ფედერაციამ (iF3) GDSFF წევრად მიიღო 2026 წლის 1 სექტემბერს. წევრობის სერტიფიკატი ხელმისაწვდომია.',
    },
    en: {
      title: 'GDSFF is an iF3 member federation for Georgia | GDSFF',
      description:
        'The International Functional Fitness Federation (iF3) welcomed GDSFF as its national federation member in Georgia on 1 September 2026. Membership certificate available.',
    },
  },
  '/glossary': {
    lastmod: '2026-12-07',
    ka: {
      title: 'სასროლო სპორტის განმარტებითი ლექსიკონი | GDSFF',
      description: 'სასროლო სპორტის ტერმინების განმარტებითი ლექსიკონი ქართულად — ჩამოტვირთვადი PDF ვერსიით.',
    },
    en: {
      title: 'Shooting Sports Glossary | GDSFF',
      description:
        'Glossary of shooting sports and range safety terms, with references to the GDSFF Safety Standards Rulebook and a downloadable PDF version.',
    },
  },
  '/safety-consent': {
    lastmod: '2026-12-07',
    ka: {
      title: 'უსაფრთხოების წესები და თანხმობის ფორმა | GDSFF',
      description: 'GDSFF-ის უსაფრთხოების წესებზე თანხმობის ფორმა სროლის ღონისძიებებში მონაწილეობისთვის.',
    },
    en: {
      title: 'Safety Rules & Informed Consent Form | GDSFF',
      description:
        'GDSFF range safety rules and the informed consent form for participants in federation shooting events in Georgia.',
    },
  },
  '/contact': {
    lastmod: '2026-12-07',
    ka: {
      title: 'კონტაქტი: ტელეფონი, ელფოსტა, მისამართი | GDSFF',
      description:
        'დაუკავშირდით საქართველოს დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაციას — ტელეფონი, ელფოსტა, მისამართი.',
    },
    en: {
      title: 'Contact GDSFF: Phone, Email, Address',
      description:
        'Get in touch with the Georgian Dynamic Shooting & Functional Fitness Federation — phone, email, address.',
    },
  },
  // Prerendered so deep links work, but excluded from search and sitemap.
  '/search': {
    noindex: true,
    ka: { title: 'ძიება | GDSFF', description: 'ძიება GDSFF-ის საიტზე.' },
    en: { title: 'Search | GDSFF', description: 'Search the GDSFF website.' },
  },
  '/membership-admin': {
    noindex: true,
    ka: { title: 'ადმინისტრირება | GDSFF', description: 'GDSFF წევრობის ადმინისტრირება.' },
    en: { title: 'Administration | GDSFF', description: 'GDSFF membership administration.' },
  },
  '/social': {
    noindex: true,
    ka: { title: 'მედია და კომუნიკაცია | GDSFF', description: 'GDSFF-ის მედიისა და კომუნიკაციის სამუშაო სივრცე.' },
    en: { title: 'Media and communications | GDSFF', description: 'GDSFF media and communications workspace.' },
  },
}

export const indexableRoutes = Object.keys(routesMeta).filter((r) => !routesMeta[r].noindex)
export const allRoutes = Object.keys(routesMeta)
export const LANGS = ['ka', 'en']

// Shared by prerendering and client navigation. Router paths exclude /ka or /en.
export function getRouteMetadata(pathname, language) {
  const route = pathname.replace(/\/+$/, '') || '/'
  if (!LANGS.includes(language) || !Object.hasOwn(routesMeta, route)) return null

  const entry = routesMeta[route]
  const urlFor = (lang) => `${SITE}/${lang}${route}`
  return {
    ...entry[language],
    language,
    url: urlFor(language),
    ogImage: OG_IMAGES[language],
    lastmod: entry.lastmod ?? LASTMOD,
    noindex: Boolean(entry.noindex),
    alternates: [
      { language: 'ka', url: urlFor('ka') },
      { language: 'en', url: urlFor('en') },
      { language: 'x-default', url: urlFor('ka') },
    ],
    locale: language === 'ka' ? 'ka_GE' : 'en_US',
    alternateLocale: language === 'ka' ? 'en_US' : 'ka_GE',
  }
}
