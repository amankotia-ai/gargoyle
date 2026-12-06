/* Where a contact enquiry goes. This is the only file to change when the founder picks a backend.

   The old page (src/pages/Contact.tsx) never sent anything: its submit handler only logged the form to the
   console, with no Supabase call, no analytics event and no consent step (the Context Engine's Marketing
   Strategy node lists this as the site's biggest leak). There is no endpoint, table or key in the repo to
   carry over, so rather than invent one, the enquiry is handed to the visitor's email app, addressed to the
   email the old page published. Nothing is sent until the visitor presses send there.

   To wire a real backend later: post the Enquiry here, return { via: 'server' } on success, and the page's
   confirmation copy can switch on `via`. */

import { contact } from './content';

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  message: string;
  visit?: { iso: string; label: string } | null;
  /* lines from the /pricing hand-over (plan, estimate range, choices), when there is one */
  estimate?: string[];
}

export interface EnquiryResult {
  via: 'email-app';
  href: string;
}

const CRLF = '\r\n';

export function enquiryMailto(e: Enquiry): string {
  const subject = e.visit ? `Site visit request: ${e.visit.label}` : `Message from ${e.name}`;
  const lines = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || 'not given'}`,
    e.visit ? `Visit day: ${e.visit.label} (${e.visit.iso})` : 'Visit day: none yet',
    ...(e.estimate?.length ? ['', ...e.estimate] : []),
    ...(e.message ? ['', e.message] : []),
  ];
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join(CRLF))}`;
}

/* Client only. Opens the visitor's email app with the enquiry filled in. */
export async function sendEnquiry(e: Enquiry): Promise<EnquiryResult> {
  const href = enquiryMailto(e);
  const a = document.createElement('a');
  a.href = href;
  a.click();
  return { via: 'email-app', href };
}
