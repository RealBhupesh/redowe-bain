// Illustrative examples of what can be built. These are not client projects.
export type Team = 'Operations' | 'Finance' | 'Support' | 'Sales';
export type Art = 'inbox' | 'invoices' | 'support' | 'leads' | 'reports' | 'knowledge';

export interface UseCase {
  id: string;
  title: string;
  team: Team;
  art: Art;
  text: string;
  check: string;
  demo?: {
    tab: string;
    from: string;
    input: string;
    steps: string[];
    outTitle: string;
    output: string;
    action: string;
    done: string;
  };
}

export const useCases: UseCase[] = [
  {
    id: 'inbox', title: 'Sort the shared inbox', team: 'Operations', art: 'inbox',
    text: 'Every message is read, labelled, and sent to the right person, with a reply already drafted.',
    check: 'You approve replies before they go out.',
    demo: {
      tab: 'Inbox',
      from: 'Email from a customer',
      input: 'Hi, we booked the hall for the 14th but there will be 60 of us now, not 40. Is that OK, and does the price change?',
      steps: ['Reads it as a booking change', 'Finds the booking for the 14th', 'Checks room size and price list'],
      outTitle: 'Draft reply',
      output: 'Hi! 60 is no problem, the hall seats 80. The larger group moves you to the next price band. I have attached the updated quote.',
      action: 'Approve and send', done: 'Sent. Booking updated to 60 guests.',
    },
  },
  {
    id: 'invoices', title: 'Enter supplier invoices', team: 'Finance', art: 'invoices',
    text: 'Invoices are read from email or scans, matched to the order, and lined up for payment.',
    check: 'Anything that does not match is flagged for you.',
    demo: {
      tab: 'Invoices',
      from: 'PDF from a supplier',
      input: 'Invoice 2041. 12 boxes of printer paper, 3 toner cartridges. Total due 486.00 in 30 days.',
      steps: ['Pulls out items, total, and due date', 'Matches it to the purchase order', 'Spots one cartridge too many'],
      outTitle: 'Needs a look',
      output: 'The order was for 2 cartridges, the invoice says 3. Everything else matches. Ask the supplier for a corrected invoice?',
      action: 'Ask the supplier', done: 'Query sent. Invoice on hold.',
    },
  },
  {
    id: 'support', title: 'Answer customer questions', team: 'Support', art: 'support',
    text: 'Common questions get an instant answer from your own help pages, policies, and order data.',
    check: 'Unsure or upset customers go straight to a person.',
    demo: {
      tab: 'Support',
      from: 'Website chat',
      input: 'I ordered the blue one but a green one turned up. I need it by Friday!',
      steps: ['Recognises a wrong item, with a deadline', 'Looks up the order and stock', 'Checks the returns policy'],
      outTitle: 'Suggested fix',
      output: 'Sorry about that. A blue one is in stock and can go out today on express, at no cost. Keep the green one until the courier collects it.',
      action: 'Approve the swap', done: 'Swap booked. Customer told.',
    },
  },
  {
    id: 'leads', title: 'Follow up new leads', team: 'Sales', art: 'leads',
    text: 'New enquiries are researched, ranked, and answered while they are still warm.',
    check: 'Your team decides who gets a call.',
    demo: {
      tab: 'Sales',
      from: 'Contact form',
      input: 'We run three dental clinics and want one booking system for all of them. Who can I talk to?',
      steps: ['Sees a multi-site business, ready to talk', 'Writes a short background note', 'Finds a free slot in the calendar'],
      outTitle: 'Ready to go',
      output: 'Thanks for getting in touch! Three clinics on one system is a good fit for us. Would Tuesday at 10:00 work for a 20 minute call?',
      action: 'Send the invite', done: 'Invite sent. Note saved to the CRM.',
    },
  },
  {
    id: 'reports', title: 'Write the weekly report', team: 'Operations', art: 'reports',
    text: 'Numbers are collected from each system and turned into a page of plain English.',
    check: 'Every figure links back to its source.',
  },
  {
    id: 'knowledge', title: 'Search everything you know', team: 'Support', art: 'knowledge',
    text: 'Ask a question and get the answer from your manuals, contracts, and notes, with the page it came from.',
    check: 'If the answer is not in your files, it says so.',
  },
];
