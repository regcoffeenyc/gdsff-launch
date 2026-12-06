import PageHero from '../components/PageHero'
import IdpaAnnouncement from '../components/IdpaAnnouncement'
import If3Announcement from '../components/If3Announcement'
import IcfraAnnouncement from '../components/IcfraAnnouncement'
import { icfraMembership } from '../content/icfraMembership'
import { idpaAnnouncement } from '../content/idpaAnnouncement'
import { if3Membership } from '../content/if3Membership'

/**
 * One federation announcement on a URL of its own.
 *
 * Both announcements used to exist only as homepage sections pointing at
 * /gallery#news-updates and /gallery#if3-membership, so neither had an address
 * a search engine or an assistant could cite. A GEO audit (2026-12-06) asked an
 * assistant about IDPA clubs in Tbilisi and it answered that no information
 * existed, returning only clubs in the US state of Georgia — while this
 * federation holds exactly that fact, IDPA club CL100829 with five certified
 * Safety Officers. The fact existed; its URL did not.
 *
 * The copy is not duplicated here. Each article renders the same component the
 * gallery page renders, in full (non-compact) mode, from the same
 * idpaAnnouncement / if3Membership content, so a page and its teaser can never
 * disagree. NewsArticle JSON-LD for these two routes is emitted by
 * scripts/prerender.mjs from the same content.
 *
 * Wording note for if3-membership, carried from if3Membership.js: the
 * certificate records iF3's recognition, not the Georgian state's. Nothing on
 * this page may be shortened to imply state recognition.
 */

export const NEWS_ARTICLES = {
  'gdsff-joins-idpa': idpaAnnouncement,
  'if3-membership': if3Membership,
  'icfra-observer-membership': icfraMembership,
}

export default function NewsArticlePage({ copy, article }) {
  const language = copy.locale === 'ka-GE' ? 'ka' : 'en'
  const source = NEWS_ARTICLES[article]
  const news = source[language]

  return (
    <>
      <PageHero eyebrow={news.eyebrow} title={news.title} text={news.summary} />
      {article === 'icfra-observer-membership' ? (
        <IcfraAnnouncement locale={copy.locale} />
      ) : article === 'gdsff-joins-idpa' ? (
        <IdpaAnnouncement locale={copy.locale} />
      ) : (
        <If3Announcement locale={copy.locale} anchor="if3-membership" />
      )}
    </>
  )
}
