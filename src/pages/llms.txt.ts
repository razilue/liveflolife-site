import type { APIRoute } from 'astro';
import { site, officeLine } from '../config/site';
import { areas } from '../data/areas';

export const GET: APIRoute = ({ site: siteUrl }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const link = (p: string) => new URL(`${base}${p}`, siteUrl).href;
  const j = site.people.justin, n = site.people.nick;
  const body = `# ${site.fullName}

> Central Florida real estate team of two brothers, Justin and Nicholas (Nick) Shrouder, brokered by ${site.brokerage}. They help people buy and sell homes in ${areas.map((a) => a.name).join(', ')}. This site has no property search; it introduces the team and connects visitors with them.

## Key facts
- Team: ${j.name} (${j.title}, FL Lic. #${j.license}) and ${n.name} (${n.title}, FL Lic. #${n.license})
- Brokerage: ${site.brokerage}, ${officeLine}
- Phone (call or text): ${site.phone}
- Email: ${site.email}
- Rating: ${site.rating.value.toFixed(1)} out of 5 from ${site.rating.count} reviews on RateMyAgent
- Track record: over $100M in homes sold; listings average 8,543 views
- Areas served: ${areas.map((a) => a.name).join(', ')} and the rest of Central Florida; nationwide referral network of agents

## Pages
- [Home](${link('/')})
- [Get to Know Us — videos and bios](${link('/about/')})
- [Buyers](${link('/buyers/')})
- [Sellers](${link('/sellers/')})
- [Home value request](${link('/home-valuation/')})
- [Areas](${link('/our-areas/')})
${areas.map((a) => `- [${a.name}, FL](${link(`/our-areas/${a.slug}/`)})`).join('\n')}
- [Client reviews](${link('/testimonials/')})
- [Contact](${link('/contact/')})

## Elsewhere
- [Instagram](${site.social.instagram})
- [Facebook](${site.social.facebook})
- [YouTube](${site.social.youtube})
- [TikTok](${site.social.tiktok})
- [RateMyAgent reviews](${site.social.ratemyagent})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
