import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { allRoutes, getRouteMetadata, indexableRoutes, LANGS, SITE } from '../src/seo/routesMeta.js'
import { enContent } from '../src/content/enContent.js'
import { kaContent } from '../src/content/kaContent.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

test('all 30 built pages have route-specific metadata and populated HTML', () => {
  for (const language of LANGS) {
    for (const route of allRoutes) {
      const meta = getRouteMetadata(route, language)
      const html = read(`dist/${language}${route === '/' ? '' : route}/index.html`)
      assert.ok(html.includes(`<html lang="${language}">`), meta.url)
      assert.ok(html.includes(`<title>${escape(meta.title)}</title>`), meta.url)
      assert.ok(html.includes(`<meta name="description" content="${escape(meta.description)}" />`), meta.url)
      assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, meta.url)
      assert.ok(html.includes(`<link rel="canonical" href="${meta.url}" />`), meta.url)
      assert.ok(html.includes(`<meta property="og:url" content="${meta.url}" />`), meta.url)
      assert.ok(html.includes(`<meta property="og:image" content="${meta.ogImage}" />`), meta.url)
      assert.ok(html.includes(`<meta name="twitter:image" content="${meta.ogImage}" />`), meta.url)
      assert.ok(!html.includes('gdsff-logo-approved.png" />'), `${meta.url} still references the 2.5 MB logo in the head`)
      if (route === '/') {
        assert.match(html, /<link rel="preload" as="image" href="\/range-hero-1600\.webp"/, meta.url)
        assert.ok(html.includes('"@type":"FAQPage"'), meta.url)
      }
      if (route === '/events') {
        // Search Console, 7 Nov 2026: every event needs performer and offers.
        // 8-9 Nov: offers need price and validFrom, so only upcoming events,
        // which carry both in the calendar, are marked up.
        const events = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
          .map((m) => JSON.parse(m[1]))
          .flatMap((j) => j['@graph'] || [j])
          .filter((n) => n['@type'] === 'SportsEvent')
        const upcoming = (language === 'ka' ? kaContent : enContent).events.calendar.events.filter((e) => !e.past)
        assert.equal(events.length, upcoming.length, meta.url)
        for (const e of events) {
          assert.equal(typeof e.offers?.price, 'number', `${meta.url} ${e.name}: offers.price`)
          assert.match(e.offers?.validFrom || '', /^\d{4}-\d{2}-\d{2}/, `${meta.url} ${e.name}: offers.validFrom`)
          assert.equal(e.performer?.name, 'Georgian Dynamic Shooting & Functional Fitness Federation', `${meta.url} ${e.name}`)
          assert.equal(e.offers?.['@type'], 'Offer', `${meta.url} ${e.name}`)
          assert.match(e.offers.availability, /^https:\/\/schema\.org\//, `${meta.url} ${e.name}`)
        }
      }
      if (route === '/leadership') assert.ok(html.includes('"@type":"Person"'), meta.url)
      assert.ok(html.includes(`<meta name="twitter:description" content="${escape(meta.description)}" />`), meta.url)
      assert.equal(html.includes('<meta name="robots" content="noindex" />'), meta.noindex, meta.url)
      assert.match(html, /<main[\s>]/, meta.url)
      assert.doesNotMatch(html, /<!--app-html-->/, meta.url)
      for (const alternate of meta.alternates) {
        assert.ok(html.includes(`hreflang="${alternate.language}" href="${alternate.url}"`), meta.url)
      }
    }
  }
})

test('sitemap includes exactly the 32 public canonical URLs', () => {
  const sitemap = read('dist/sitemap.xml')
  const actual = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  assert.equal((sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) ?? []).length, 32)
  const expected = LANGS.flatMap((language) => indexableRoutes.map((route) => getRouteMetadata(route, language).url))
  assert.equal(actual.length, 32)
  assert.deepEqual(actual.sort(), expected.sort())
})

const folderAliases = ['/downloads', '/downloads/']

test('legacy redirects are permanent and every destination was prerendered', () => {
  const config = JSON.parse(read('vercel.json'))
  // Language-prefixed sources are the canonical-alias redirects tested below.
  // Folder aliases such as /downloads are tested in their own test below.
  const legacy = config.redirects.filter(({ source, destination }) => !source.startsWith('/:lang') && !destination.startsWith('https://') && !folderAliases.includes(source))
  assert.equal(legacy.length, allRoutes.length)
  assert.deepEqual(legacy.map(({ source }) => source).sort(), [...allRoutes].sort())
  for (const redirect of legacy) {
    assert.equal(redirect.permanent, true, redirect.source)
    assert.equal(`${SITE}${redirect.destination}`, getRouteMetadata(redirect.source, 'ka').url)
  }
  assert.equal(config.rewrites, undefined, 'Do not restore the SPA catch-all that hides real 404s')
  assert.match(read('dist/404.html'), /name="robots" content="noindex"/)
})

/* Disallow and noindex cancel each other out. A page that is never crawled is
   a page whose noindex is never read, so Google may index the URL from a link
   anyway and report "Indexed, though blocked by robots.txt" — the block makes
   the page harder to remove, not easier. Every route we want out of the index
   carries noindex, so none of them may be blocked here. */
test('no noindex route is also blocked in robots.txt', () => {
  const robots = read('public/robots.txt')
  const disallowed = [...robots.matchAll(/^\s*Disallow:\s*(\S+)/gim)].map((match) => match[1])

  for (const route of allRoutes) {
    for (const language of LANGS) {
      if (!getRouteMetadata(route, language).noindex) {
        continue
      }

      const path = `/${language}${route === '/' ? '' : route}`
      assert.ok(
        !disallowed.some((rule) => path === rule || path.startsWith(rule.replace(/\*$/, ''))),
        `${path} is noindex and must stay crawlable, but robots.txt blocks it`,
      )
    }
  }
})

test('robots.txt still points at the sitemap', () => {
  assert.match(read('public/robots.txt'), new RegExp(`^Sitemap: ${SITE}/sitemap\\.xml$`, 'm'))
})

test('trailing slash aliases keep the same canonical; unknown routes have no public metadata', () => {
  assert.equal(getRouteMetadata('/about/', 'en').url, `${SITE}/en/about`)
  assert.equal(getRouteMetadata('/', 'ka').url, `${SITE}/ka/`)
  assert.equal(getRouteMetadata('/missing-page', 'en'), null)
  assert.equal(getRouteMetadata('/about', 'fr'), null)
})

/* Search Console, October 2026: "Blocked due to other 4xx issue". Googlebot
   reads /api/ paths out of the bundle, fetches them with GET and gets 405 from
   the POST-only endpoints. /api/ is kept out of the crawl, except the two GET
   endpoints the public pages call while rendering. */
test('robots.txt keeps /api/ out of the crawl but allows the render endpoints', () => {
  const robots = read('public/robots.txt')
  assert.match(robots, /^Disallow: \/api\/$/m)
  for (const path of ['/api/auth/session', '/api/membership/summary']) {
    assert.match(robots, new RegExp(`^Allow: ${path}$`, 'm'), `${path} must stay crawlable for rendering`)
  }
  const headers = JSON.parse(read('vercel.json')).headers
  const api = headers.find((rule) => rule.source === '/api/(.*)')
  assert.ok(api?.headers.some((h) => h.key === 'X-Robots-Tag' && h.value === 'noindex'), 'API responses must carry X-Robots-Tag: noindex')
})

/* Every image path exported by siteAssets.js must exist in public/: a missing
   file is a broken image for visitors and a 404 for Google. */
test('every image in siteAssets.js exists in public/', async () => {
  const source = read('src/siteAssets.js')
  const files = [...source.matchAll(/BASE_URL\}([^`'"]+)/g)].map((match) => match[1])
  assert.ok(files.length > 0)
  for (const file of files) {
    assert.doesNotThrow(() => readFileSync(new URL(`../public/${file}`, import.meta.url)), `public/${file} is missing`)
  }
})

/* Search Console, 9 Nov 2026: "Alternative page with proper canonical tag".
   /en/about/ and /ka/index.html served the same page as /en/about and /ka/
   with 200, so Google crawled both and reported the duplicates. Each alias
   now redirects permanently to the URL its canonical names. */
test('trailing-slash and index.html aliases redirect to the canonical URL', () => {
  const redirects = JSON.parse(read('vercel.json')).redirects
  const find = (source) => redirects.find((r) => r.source === source)
  for (const source of ['/:lang(ka|en)', '/:lang(ka|en)/index.html', '/:lang(ka|en)/:page/index.html', '/:lang(ka|en)/:page/']) {
    assert.equal(find(source)?.permanent, true, source)
  }
  assert.equal(find('/:lang(ka|en)/:page/').destination, '/:lang/:page')
  /* :page matches a single segment, so nested routes such as
     /en/news/gdsff-joins-idpa need their own alias redirects or Vercel serves
     both the slashed and unslashed form with 200 and the 9 Nov report returns.
     Every indexable route deeper than one segment must be covered here. */
  for (const source of ['/:lang(ka|en)/:section/:page/index.html', '/:lang(ka|en)/:section/:page/']) {
    assert.equal(find(source)?.permanent, true, source)
    assert.equal(find(source).destination, '/:lang/:section/:page')
  }
  const deep = indexableRoutes.filter((route) => route.split('/').length - 1 > 1)
  assert.ok(deep.length > 0, 'nested routes exist, so the patterns above are load-bearing')
  for (const route of deep) {
    assert.equal(route.split('/').length - 1, 2, `${route}: only two-segment routes have an alias redirect`)
  }
  for (const language of LANGS) {
    assert.equal(getRouteMetadata('/', language).url, `${SITE}/${language}/`)
    assert.equal(getRouteMetadata('/about/', language).url, `${SITE}/${language}/about`)
  }
})

/* An upcoming event without a fee or a registration date would bring the
   Search Console warning back: the calendar must carry both. */
test('every upcoming calendar event states entryFee and registrationOpens', () => {
  for (const content of [enContent, kaContent]) {
    for (const e of content.events.calendar.events.filter((x) => !x.past)) {
      assert.equal(typeof e.entryFee, 'number', `${e.title}: entryFee (GEL) missing`)
      assert.match(e.registrationOpens || '', /^\d{4}-\d{2}-\d{2}$/, `${e.title}: registrationOpens missing`)
    }
  }
})

/* The range journal lives on its own subdomain. Typing gdsff.com/journal on a
   phone lands there instead of on the federation site Safari autocompletes. */
test('gdsff.com/journal goes to the range journal', () => {
  const r = JSON.parse(read('vercel.json')).redirects.find((x) => x.source === '/journal')
  assert.equal(r?.destination, 'https://journal.gdsff.com/')
})

/* A fact with no URL cannot be cited. A GEO audit (2026-12-06) asked an
   assistant about IDPA clubs in Tbilisi and it answered that no information
   existed, returning only clubs in the US state of Georgia — while this
   federation is IDPA club CL100829 with five certified Safety Officers. The
   claim lived in a homepage section pointing at /gallery#news-updates, so it
   had no address to cite and nothing disambiguated "Georgia" from the US state.
   Both announcements now have their own routes, NewsArticle markup, and name
   the city and country in the passage carrying the claim. */
test('each federation announcement has its own citable URL and NewsArticle markup', () => {
  const articles = {
    '/news/gdsff-joins-idpa': { published: '2026-10-04', mustSay: ['CL100829', 'Tbilisi'] },
    '/news/if3-membership': { published: '2026-09-01', mustSay: [] },
    '/news/icfra-observer-membership': { published: '2026-10-05', mustSay: ['Observer', 'Tbilisi'] },
  }
  for (const [route, expected] of Object.entries(articles)) {
    assert.ok(indexableRoutes.includes(route), `${route} must be in the sitemap`)
    for (const language of LANGS) {
      const { url } = getRouteMetadata(route, language)
      const html = read(`dist/${language}${route}/index.html`)
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map((match) => JSON.parse(match[1]))
      const article = blocks.find((block) => block['@type'] === 'NewsArticle')
      assert.ok(article, `${language}${route} must carry NewsArticle`)
      assert.equal(article.datePublished, expected.published)
      assert.equal(article.url, url)
      assert.equal(article.publisher['@id'], `${SITE}/#organization`)
      assert.equal(article.author['@id'], `${SITE}/#organization`)
      assert.ok(article.headline && article.articleBody, 'headline and body come from the shared content')
      assert.match(html, new RegExp(`<link rel="canonical" href="${url}" />`))
      // The source link must never be a known 404 again.
      assert.doesNotMatch(html, /idpa\.com\/clubs\/gdsff/)
    }
    // The English page is what an English-language query reaches, so the
    // disambiguating facts must be in its own copy, not only in the Georgian.
    const englishText = read(`dist/en${route}/index.html`).replace(/<[^>]+>/g, ' ')
    for (const phrase of expected.mustSay) {
      assert.ok(englishText.includes(phrase), `en${route} must state ${phrase}`)
    }
  }
})

/* Search Console, 10 Dec 2026: "Not found (404)". Googlebot requests
   path-shaped strings it finds in the JavaScript bundle, as it did with /api/
   in October. The bundle holds the bare folder "/downloads/" (the base the
   document links are built from) and "/media/placeholder.jpg", and neither
   existed. Every absolute path quoted in the bundle must now be a file, a
   prerendered page or a redirect. */
test('every path quoted in the JavaScript bundle resolves', () => {
  const config = JSON.parse(read('vercel.json'))
  for (const source of folderAliases) {
    const redirect = config.redirects.find((r) => r.source === source)
    assert.ok(redirect, `${source} has no redirect`)
    assert.equal(redirect.destination, '/ka/documents')
    assert.equal(redirect.permanent, true)
  }
  const redirectPatterns = config.redirects.map(({ source }) =>
    new RegExp(`^${source.replace(/:\w+\(([^)]+)\)/g, '($1)').replace(/:\w+/g, '[^/]+')}$`))
  const resolves = (path) => {
    const file = new URL(`../dist${path}`, import.meta.url)
    return existsSync(file) && !path.endsWith('/')
      || existsSync(new URL(`../dist${path.replace(/\/$/, '')}/index.html`, import.meta.url))
      || redirectPatterns.some((pattern) => pattern.test(path))
  }
  const folders = /^\/(downloads|documents|media|images|gallery|leadership|icons|fonts|ka|en|news)(\/|$)/
  const assets = readdirSync(new URL('../dist/assets/', import.meta.url)).filter((name) => name.endsWith('.js'))
  const missing = new Set()
  for (const name of assets) {
    for (const [, path] of read(`dist/assets/${name}`).matchAll(/["'`](\/[A-Za-z0-9_\-./]+)["'`]/g)) {
      if (folders.test(path) && !resolves(path)) missing.add(path)
    }
  }
  assert.deepEqual([...missing], [])
})
