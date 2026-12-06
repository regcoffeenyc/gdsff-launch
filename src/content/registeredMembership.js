// Federation-confirmed total supplied on 7 December 2026, replacing the 101
// confirmed on 3 October 2026. This is a manually maintained public snapshot,
// not the number of website application records.
// Change it only when the federation confirms a new registered-member total.
//
// The 101 contradicted the figure iF3 published on 1 September 2026, quoting the
// federation president: "grow beyond our two hundred registered members". A GEO
// audit (2026-12-06) found assistants answering with iF3's 200 rather than this
// site's 101, so the site was losing its own fact to a third party. The
// federation confirmed 200 as the canonical total on 7 December 2026.
export const registeredMembership = Object.freeze({
  total: 200,
  confirmedOn: '2026-12-07',
  source: 'Federation confirmation',
})

export const registeredMembershipCopy = {
  en: { label: 'Registered members', note: 'Federation-confirmed total as of', updateNote: 'Updated on federation confirmation.' },
  ka: { label: 'რეგისტრირებული წევრები', note: 'ფედერაციის მიერ დადასტურებული რაოდენობა', updateNote: 'განახლდება ფედერაციის დადასტურებით.' },
}
