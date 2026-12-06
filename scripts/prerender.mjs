// Build-time prerenderer.
// Runs after `vite build` (client) and `vite build --ssr` (server entry).
// For every route x language it renders real HTML and writes
// dist/<lang><route>/index.html with route-specific head tags, hreflang,
// share image and structured data. It also generates dist/sitemap.xml from
// routesMeta so the sitemap can never disagree with what was prerendered.

import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { mkdirSync, readFileSync, writeFileSync, cpSync, existsSync } from 'node:fs'
import { getRouteMetadata, allRoutes, indexableRoutes, LANGS, SITE } from '../src/seo/routesMeta.js'
import { faqContent } from '../src/content/faqContent.js'
import { enContent } from '../src/content/enContent.js'
import { kaContent } from '../src/content/kaContent.js'
import { glossaryTerms, glossaryCategories } from '../src/content/glossaryContent.js'
import { idpaAnnouncement } from '../src/content/idpaAnnouncement.js'
import { if3Membership } from '../src/content/if3Membership.js'
import { icfraMembership } from '../src/content/icfraMembership.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const dist = join(root, 'dist')
const ssrDist = join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(join(ssrDist, 'prerender-entry.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const ORG_ID = `${SITE}/#organization`
const content = { en: enContent, ka: kaContent }

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function jsonld(payload) {
  return `<script type="application/ld+json">\n    ${JSON.stringify(payload)}\n    </script>`
}

// FAQPage mirrors the visible homepage FAQ, both languages.
function faqJsonld(lang) {
  return jsonld({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqContent[lang].map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  })
}

// The federation itself, inline, so performer and organizer resolve even where
// a validator does not follow the @id to the Organization node in the template.
const FEDERATION = {
  '@type': 'SportsOrganization',
  '@id': ORG_ID,
  name: 'Georgian Dynamic Shooting & Functional Fitness Federation',
  url: SITE,
}

// How to take part, as an Offer. Only facts the calendar holds go in: the
// entry route (the calendar entry, where the bulletin is published), the
// currency, and whether entries are open. A price is stated only when the
// calendar entry carries one (`entryFee`, in GEL); none is invented.
function eventOffer(event, url) {
  const membersOnly = /members only|მხოლოდ წევრ/i.test(event.status || '')
  const offer = {
    '@type': 'Offer',
    url,
    priceCurrency: 'GEL',
    availability: event.past
      ? 'https://schema.org/SoldOut'
      : membersOnly
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock',
    category: membersOnly ? 'Members' : 'Entry',
  }
  if (typeof event.entryFee === 'number') offer.price = event.entryFee
  if (event.registrationOpens) offer.validFrom = event.registrationOpens
  return offer
}

// One SportsEvent per calendar entry, built from the same data the page renders.
// Search Console, 7 November 2026: "Missing field 'offers'" and "Missing field
// 'performer'" on every entry. The performer of a federation event is the
// federation (its athletes compete under it; clinics and the assembly are run
// by it), and the offer is the entry route above.
// Search Console, 8-9 November 2026: "Missing field 'price'" and "Missing
// field 'validFrom'" (in 'offers'). Every flagged entry was an event that had
// already taken place, whose fee and registration date the calendar does not
// hold. Google shows only upcoming events, so past entries stay on the page for
// reference but are no longer marked up; an upcoming entry states its fee
// (`entryFee`, GEL) and the day entries open (`registrationOpens`, YYYY-MM-DD)
// in the calendar, and both go into its offer. Nothing is invented.
function eventsJsonld(lang, pageUrl, image) {
  const events = content[lang].events.calendar.events.filter((event) => !event.past)
  if (!events.length) return ''
  const url = `${pageUrl}#calendar-2026`
  return jsonld({
    '@context': 'https://schema.org',
    '@graph': events.map((event) => ({
      '@type': 'SportsEvent',
      name: event.title,
      description: event.description,
      startDate: event.date,
      endDate: event.endDate ?? event.date,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: event.location,
        address: { '@type': 'PostalAddress', addressLocality: event.location, addressCountry: 'GE' },
      },
      organizer: FEDERATION,
      performer: FEDERATION,
      offers: eventOffer(event, url),
      url,
      image,
      inLanguage: lang,
    })),
  })
}

// Person nodes for the named leadership, bound to the organization.
function leadershipJsonld(lang, pageUrl) {
  const people =
    lang === 'ka'
      ? [
          { name: 'გიორგი გაგნიძე', jobTitle: 'პრეზიდენტი', id: 'president' },
          { name: 'ანა ფანჩულიძე', jobTitle: 'დირექტორი', id: 'director' },
        ]
      : [
          { name: 'Giorgi Gagnidze', jobTitle: 'President', id: 'president' },
          { name: 'Ana Panchulidze', jobTitle: 'Director', id: 'director' },
        ]
  return jsonld({
    '@context': 'https://schema.org',
    '@graph': people.map((person) => ({
      '@type': 'Person',
      '@id': `${SITE}/#${person.id}`,
      name: person.name,
      jobTitle: person.jobTitle,
      worksFor: { '@id': ORG_ID },
      url: `${pageUrl}#${person.id}`,
    })),
  })
}

// DefinedTermSet for the explanatory glossary. Built from the same
// glossaryContent.js the page and the printable PDF render, so the markup can
// never drift from the visible terms. Each term carries its category and, where
// the rulebook defines it, the GDSFF Safety Standards Rulebook section as
// termCode. Nothing is invented: a term without a `cite` simply omits termCode.
function glossaryJsonld(lang, pageUrl) {
  const setId = `${pageUrl}#glossary`
  const catName = Object.fromEntries(glossaryCategories.map((c) => [c.key, c[lang]]))
  return jsonld({
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': setId,
    name: lang === 'ka' ? 'განმარტებითი ლექსიკონი' : 'Explanatory Glossary',
    url: pageUrl,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
    hasDefinedTerm: glossaryTerms.map((entry) => {
      const term = {
        '@type': 'DefinedTerm',
        name: entry[lang].term,
        description: entry[lang].def,
        inDefinedTermSet: { '@id': setId },
      }
      if (catName[entry.cat]) term.termCode = catName[entry.cat]
      if (entry.cite) term.identifier = `GDSFF Safety Standards Rulebook ${entry.cite}`
      return term
    }),
  })
}

// NewsArticle for the two federation announcements, each on its own route.
// Built from the same idpaAnnouncement / if3Membership content the pages
// render, so the markup cannot drift from the visible copy. datePublished is
// the announcement's own date; publisher and author are the federation. The
// `source` is marked up as `citation` only when one is set — the IDPA per-club
// deep link 404s, so it is the registry root, and a null source emits nothing.
const NEWS = {
  '/news/gdsff-joins-idpa': idpaAnnouncement,
  '/news/if3-membership': if3Membership,
  '/news/icfra-observer-membership': icfraMembership,
}

function newsJsonld(route, lang, pageUrl, image) {
  const entry = NEWS[route]
  if (!entry) return ''
  const news = entry[lang]
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${pageUrl}#article`,
    headline: news.title,
    description: news.summary,
    articleBody: [news.lead, news.representation, news.text].filter(Boolean).join(' '),
    datePublished: entry.date,
    dateModified: entry.date,
    inLanguage: lang,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    url: pageUrl,
    image,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': ORG_ID },
  }
  if (entry.source) payload.citation = entry.source
  return jsonld(payload)
}

// Where a page sits: home, then the page; an announcement sits under News &
// Gallery, which is where the site lists it. Names are the pages' own titles
// with the brand suffix dropped, so the trail cannot disagree with the page.
function crumbName(route, lang) {
  const parts = getRouteMetadata(route, lang).title.split(' | ')
  return (parts.find((part) => part !== 'GDSFF') ?? parts[0]).split(': ')[0]
}

function breadcrumbJsonld(route, lang) {
  if (route === '/') return ''
  const trail = ['/', ...(NEWS[route] ? ['/gallery'] : []), route]
  return jsonld({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step === '/' ? 'GDSFF' : crumbName(step, lang),
      item: getRouteMetadata(step, lang).url,
    })),
  })
}

function routeHead(route, lang, meta) {
  const parts = []
  if (!meta.noindex) parts.push(breadcrumbJsonld(route, lang))
  if (route === '/') {
    // The hero photo is the LCP element on the homepage: fetch it before CSS is parsed.
    parts.push(
      `<link rel="preload" as="image" href="/range-hero-1600.webp" imagesrcset="/range-hero-960.webp 960w, /range-hero-1600.webp 1600w" imagesizes="100vw" fetchpriority="high" />`,
    )
    parts.push(faqJsonld(lang))
  }
  if (route === '/events') parts.push(eventsJsonld(lang, meta.url, meta.ogImage))
  if (route === '/leadership') parts.push(leadershipJsonld(lang, meta.url))
  if (route === '/glossary') parts.push(glossaryJsonld(lang, meta.url))
  if (NEWS[route]) parts.push(newsJsonld(route, lang, meta.url, meta.ogImage))
  return parts.filter(Boolean).join('\n    ')
}

function buildHead(route, lang) {
  const meta = getRouteMetadata(route, lang)
  const { url } = meta
  const hreflang = meta.alternates.map(({ language, url }) =>
    `<link rel="alternate" hreflang="${language}" href="${url}" />`,
  ).join('\n    ')
  const robots = meta.noindex ? '\n    <meta name="robots" content="noindex" />' : ''
  return { meta, url, hreflang, robots }
}

let count = 0
for (const lang of LANGS) {
  for (const route of allRoutes) {
    const { meta, url, hreflang, robots } = buildHead(route, lang)
    const appHtml = render(route === '/' ? '/' + lang + '/' : '/' + lang + route, lang)

    let html = template
      .replace('<html lang="ka">', `<html lang="${lang}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${esc(meta.description)}" />`,
      )
      .replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${url}" />\n    ${hreflang}${robots}`,
      )
      .replace(
        /<meta property="og:title" content="[^"]*" \/>/,
        `<meta property="og:title" content="${esc(meta.title)}" />`,
      )
      .replace(
        /<meta property="og:locale" content="[^"]*" \/>/,
        `<meta property="og:locale" content="${meta.locale}" />\n    <meta property="og:locale:alternate" content="${meta.alternateLocale}" />`,
      )
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${esc(meta.description)}" />`,
      )
      .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${meta.ogImage}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${meta.ogImage}" />`)
      .replace(
        /<meta name="twitter:title" content="[^"]*" \/>/,
        `<meta name="twitter:title" content="${esc(meta.title)}" />`,
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*" \/>/,
        `<meta name="twitter:description" content="${esc(meta.description)}" />`,
      )
      .replace('<!--route-head-->', routeHead(route, lang, meta))
      .replace('<!--faq-jsonld-->', '')
      .replace('<!--app-html-->', appHtml)

    const outDir = route === '/' ? join(dist, lang) : join(dist, lang, route.slice(1))
    mkdirSync(outDir, { recursive: true })
    writeFileSync(join(outDir, 'index.html'), html)
    count++
  }
}

// Sitemap: exactly the indexable, canonical URLs, with reciprocal hreflang.
const urlEntries = []
for (const route of indexableRoutes) {
  for (const lang of LANGS) {
    const meta = getRouteMetadata(route, lang)
    const alternates = meta.alternates
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.language}" href="${a.url}"/>`)
      .join('\n')
    urlEntries.push(`  <url>\n    <loc>${meta.url}</loc>\n    <lastmod>${meta.lastmod}</lastmod>\n${alternates}\n  </url>`)
  }
}
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries.join('\n')}\n</urlset>\n`,
)

// llms.txt: the same indexable pages, by name, for assistants that read it.
// Titles and descriptions only — every fact stays on its own page.
const llmsSection = (lang, heading) =>
  `## ${heading}\n\n` +
  indexableRoutes
    .map((route) => {
      const meta = getRouteMetadata(route, lang)
      return `- [${meta.title.replace(/ \| GDSFF$/, '')}](${meta.url}): ${meta.description}`
    })
    .join('\n')
writeFileSync(
  join(dist, 'llms.txt'),
  `# GDSFF — Georgian Dynamic Shooting & Functional Fitness Federation\n\n> The national federation for dynamic shooting and functional fitness in Georgia, based in Tbilisi. The site is published in Georgian (/ka/) and English (/en/).\n\n${llmsSection('en', 'English')}\n\n${llmsSection('ka', 'ქართული')}\n`,
)

// 404 page must exist in output for Vercel to serve real 404s.
if (existsSync(join(root, 'public', '404.html'))) {
  cpSync(join(root, 'public', '404.html'), join(dist, '404.html'))
}

console.log(`Prerendered ${count} pages (${LANGS.length} languages x ${allRoutes.length} routes) and sitemap.xml with ${urlEntries.length} URLs.`)
