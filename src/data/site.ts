export const site = {
  name: 'Red Owl Labs',
  email: 'hello@redowl.studio',
  studio: 'https://redowl.studio/',
  description:
    'Red Owl Labs builds AI into the way your business already works: automations, assistants, document AI, and custom tools.',
};

// Optional. Each one appears on the site as soon as it is filled in.
export const contact = {
  whatsapp: '', // number with country code, digits only
  booking: '', // full link to a booking calendar
};
export const founder: { name: string; role: string; note: string; photo: string } | null = null; // photo: file name in src/assets/photos

export const auditLink = '/contact/?for=AI+audit';

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Use cases', href: '/use-cases/' },
  { label: 'AI audit', href: '/audit/' },
  { label: 'Questions', href: '/questions/' },
];

export const services = [
  {
    id: 'automations',
    name: 'Automations',
    text: 'The repetitive work between your apps, handled. AI reads what comes in, decides where it goes, and does the typing.',
    goodFor: ['Sorting an inbox', 'Copying details between systems', 'Chasing replies and follow-ups'],
    art: 'automations',
  },
  {
    id: 'assistants',
    name: 'Assistants',
    text: 'A helper for your team or your customers that answers from your own information and hands over to a person when it should.',
    goodFor: ['Customer questions', 'New staff finding their feet', 'Drafting in your tone of voice'],
    art: 'assistants',
  },
  {
    id: 'document-ai',
    name: 'Document AI',
    text: 'Turns piles of PDFs, forms, and scans into clean data you can search, check, and use.',
    goodFor: ['Invoices and receipts', 'Contracts and applications', 'Searching years of old files'],
    art: 'documents',
  },
  {
    id: 'custom-tools',
    name: 'Custom tools',
    text: 'When nothing off the shelf fits, we design and build the software around the job, with AI inside and an interface people like using.',
    goodFor: ['Internal dashboards', 'Quoting and estimating', 'AI features in your own product'],
    art: 'custom',
  },
] as const;
