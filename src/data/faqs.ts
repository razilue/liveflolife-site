// Shared FAQ answers. `a` is plain text (used in JSON-LD); `html` is the
// on-page version when it needs links.
import { site, officeLine } from '../config/site';

export type QA = { q: string; a: string; html?: string };

const ext = (href: string, label: string) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

export const faqAreas: QA = {
  q: 'Which areas do the Shrouder Brothers serve?',
  a: 'Kissimmee, St. Cloud, Orlando, Lake Nona, Winter Garden and Clermont — and the rest of Central Florida. Moving somewhere else? Our referral network of quality agents runs nationwide, so always feel free to ask for a recommendation.',
};

export const faqSearch: QA = {
  q: 'Do you have a home search on your site?',
  a: 'No. Browse on whichever site you like — for example Realtor.com or Zillow.com — then send us the homes that catch your eye. We’ll tell you what we know, set up tours and help you decide.',
  html: `No. Browse on whichever site you like — for example ${ext('https://www.realtor.com/', 'Realtor.com')} or ${ext('https://www.zillow.com/', 'Zillow.com')} — then send us the homes that catch your eye. We’ll tell you what we know, set up tours and help you decide.`,
};

export const faqBrokerage: QA = {
  q: 'Who is your brokerage?',
  a: `Avanti Way is a technology-driven real estate brokerage and investment group founded in 2006 and headquartered in Doral, Florida, serving buyers, sellers, renters, investors and real estate agents (“Agentpreneurs”) across Florida. It has been named among the top 50 real estate brokerages in the United States. Our local branch: ${site.brokerage}, ${officeLine}.`,
};

export const faqLd = (items: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
