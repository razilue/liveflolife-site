// Every business fact and compliance string lives here, so it is written the
// same way everywhere (header, footer, contact page, JSON-LD, llms.txt).

export const site = {
  name: 'LiveFloLife',
  team: 'The Shrouder Brothers',
  fullName: 'LiveFloLife — The Shrouder Brothers',
  tagline: 'Central Florida real estate',
  // Main number is Justin's line.
  phone: '407-690-4917',
  phoneHref: 'tel:+14076904917',
  smsHref: 'sms:+14076904917',
  email: 'homes@liveflolife.com',
  brokerage: 'Avanti Way Realty', // may need to become "Avanti Way Realty LLC" — confirm with Avanti
  office: {
    street: '7726 Winegard Road',
    city: 'Orlando',
    region: 'FL',
    postal: '32809',
  },
  people: {
    justin: {
      name: 'Justin Shrouder',
      title: 'Broker Associate',
      license: 'BK3318523',
      phone: '407-690-4917',
      phoneHref: 'tel:+14076904917',
      email: 'justin@liveflolife.com',
    },
    nick: {
      name: 'Nicholas Shrouder',
      short: 'Nick',
      title: 'Sales Associate',
      license: 'SL3325360',
      // Nick is reached through the main (Justin's) line or his email.
      phone: '407-690-4917',
      phoneHref: 'tel:+14076904917',
      email: 'nicholas@liveflolife.com',
    },
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100064026576475',
    instagram: 'https://www.instagram.com/theshrouderbrothers/',
    youtube: 'https://www.youtube.com/@shrouderbrothers7633',
    tiktok: 'https://www.tiktok.com/@liveflolife',
    ratemyagent: 'https://www.ratemyagent.com/real-estate-agent/justin-shrouder-b13fg7/sales/reviews',
  },
  rating: { value: 5.0, count: 40, source: 'RateMyAgent' },
  // How form submissions reach homes@liveflolife.com:
  //  - PUBLIC_WEB3FORMS_KEY (access key from web3forms.com, issued to the inbox) → emailed directly; or
  //  - PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) → POSTed there; otherwise
  //  - the visitor's email app opens with the message filled in.
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || '',
  formEndpoint: import.meta.env.PUBLIC_WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : (import.meta.env.PUBLIC_FORM_ENDPOINT || ''),
  year: 2026,
};

export const officeLine = `${site.office.street}, ${site.office.city}, ${site.office.region} ${site.office.postal}`;
