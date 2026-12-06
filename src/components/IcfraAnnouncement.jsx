import { Link } from 'react-router-dom'
import { icfraMembership } from '../content/icfraMembership'
import './If3Announcement.css'

// Same card as the IDPA and iF3 announcements, from content/icfraMembership.js.
// Compact on the homepage (teaser linking to the article), full on the gallery
// page and on /news/icfra-observer-membership.
export default function IcfraAnnouncement({ locale, compact = false }) {
  const language = locale === 'ka-GE' ? 'ka' : 'en'
  const news = icfraMembership[language]
  const titleId = compact ? 'icfra-teaser-title' : 'icfra-news-title'
  return (
    <section id={compact ? 'latest-icfra-news' : 'icfra-membership'} className="container section-space anchor-section">
      <article className={`if3-announcement${compact ? ' if3-announcement-compact' : ''}`} aria-labelledby={titleId}>
        <div className="if3-news-mark" aria-hidden="true">
          <span>GDSFF</span>
          <span className="if3-news-mark-line" />
          <strong>ICFRA</strong>
          <span>{news.markLabel}</span>
        </div>
        <div className="if3-news-copy">
          <div className="if3-news-meta">
            <p className="eyebrow">{news.eyebrow}</p>
            <time dateTime={icfraMembership.date}>{news.dateLabel}</time>
          </div>
          <h2 id={titleId}>{news.title}</h2>
          <p>{compact ? news.summary : news.lead}</p>
          {!compact && <>
            <p>{news.representation}</p>
            <p>{news.text}</p>
          </>}
          <div className="if3-news-actions">
            <Link className="primary-button" to={compact ? '/news/icfra-observer-membership' : '/contact'}>
              {compact ? news.readMore : news.contactLabel}
            </Link>
            {icfraMembership.source && (
              <a className="if3-source-link" href={icfraMembership.source} target="_blank" rel="noopener noreferrer">
                {news.sourceLabel} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  )
}
