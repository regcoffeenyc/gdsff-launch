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
        'დინამიური სროლისა და ფუნქციური ფიტნესის ეროვნული ფედერაცია საქართველოში: 2026 წლის ღონისძიებები, წევრობა, უსაფრთხოების წესები, დოკუმენტები და კონტაქტი.',
    },
    en: {
      title: 'GDSFF | Georgian Dynamic Shooting & Functional Fitness Federation',
      description:
        'The national federation for dynamic shooting and functional fitness in Georgia: 2026 events, membership, safety rules, official documents and contacts.',
    },
  },
  '/about': {
    ka: {
      title: 'ჩვენ შესახებ | GDSFF',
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
    ka: {
      title: 'სპორტული დისციპლინები | GDSFF',
      description:
        'დინამიური სროლა, ფუნქციური ფიტნესი და სხვა დისციპლინები GDSFF-ის ეგიდით საქართველოში.',
    },
    en: {
      title: 'Sports Disciplines | GDSFF',
      description:
        'Dynamic shooting, functional fitness and other disciplines governed by GDSFF in Georgia.',
    },
  },
  '/leadership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'ხელმძღვანელობა | GDSFF',
      description: 'GDSFF-ის ხელმძღვანელობა — პრეზიდენტი, დირექტორი და გუნდი.',
    },
    en: {
      title: 'Leadership | GDSFF',
      description: 'GDSFF leadership — president, director and the federation team.',
    },
  },
  '/membership': {
    lastmod: '2026-12-07',
    ka: {
      title: 'გახდი წევრი | GDSFF',
      description:
        'შემოუერთდით GDSFF-ს — წევრობის ონლაინ განაცხადი სპორტსმენებისთვის, კლუბებისა და პარტნიორებისთვის.',
    },
    en: {
      title: 'Become a Member | GDSFF',
      description:
        'Join GDSFF — online membership application for athletes, clubs and partners in Georgia.',
    },
  },
  '/events': {
    ka: {
      title: 'შეჯიბრებები და ივენთები | GDSFF',
      description:
        'GDSFF-ის 2026 წლის კალენდარი — ეროვნული ჩემპიონატები, სავარჯიშო ბანაკები და საერთაშორისო ივენთები.',
    },
    en: {
      title: 'Dynamic Shooting & Functional Fitness Events 2026 | GDSFF',
      description:
        'GDSFF 2026 calendar — national championships, training camps and international events in Georgia.',
    },
  },
  '/partners': {
    ka: {
      title: 'პარტნიორები | GDSFF',
      description: 'GDSFF-ის პარტნიორი ორგანიზაციები, სასროლეთები და მხარდამჭერები.',
    },
    en: {
      title: 'Partners | GDSFF',
      description: 'GDSFF partner organizations, shooting ranges and supporters.',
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
    lastmod: '2026-10-04',
    ka: {
      title: 'სიახლეები და გალერეა | GDSFF',
      description: 'GDSFF-ის ოფიციალური სიახლეები, iF3-ის წევრობა და ფოტო-ვიდეო მასალა ფედერაციის ღონისძიებებიდან.',
    },
    en: {
      title: 'News & Gallery | GDSFF',
      description: 'Official GDSFF news, iF3 membership announcement, photos and videos from federation events.',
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
      title: 'განმარტებითი ლექსიკონი | GDSFF',
      description: 'სასროლო სპორტის ტერმინების განმარტებითი ლექსიკონი ქართულად — ჩამოტვირთვადი PDF ვერსიით.',
    },
    en: {
      title: 'Shooting Sports Glossary | GDSFF',
      description: 'Glossary of shooting sports terminology with a downloadable PDF version.',
    },
  },
  '/safety-consent': {
    ka: {
      title: 'უსაფრთხოების თანხმობა | GDSFF',
      description: 'GDSFF-ის უსაფრთხოების წესებზე თანხმობის ფორმა სროლის ღონისძიებებში მონაწილეობისთვის.',
    },
    en: {
      title: 'Safety Consent | GDSFF',
      description: 'GDSFF safety rules consent form for participation in shooting events.',
    },
  },
  '/contact': {
    ka: {
      title: 'კონტაქტი | GDSFF',
      description:
        'დაუკავშირდით საქართველოს დინამიური სროლისა და ფუნქციური ფიტნესის ფედერაციას — ტელეფონი, ელფოსტა, მისამართი.',
    },
    en: {
      title: 'Contact the Federation | GDSFF',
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
