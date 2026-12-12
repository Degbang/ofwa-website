/**
 * Every form on the site (Contact, Volunteer, Partner, Donate, Join a Hub)
 * sends through Web3Forms, which emails each submission to the inbox its
 * access key was created for: FORMS_INBOX below.
 *
 * The access key is public by design — it can only ever deliver to that one
 * inbox — so it lives here in the code, not in .env. (It used to be read from
 * .env, which never reaches the Cloudflare build, so the live forms showed
 * "sent" and delivered nothing.)
 *
 * To change the inbox: create a key at https://web3forms.com for the new
 * address, paste it below and update FORMS_INBOX.
 */
export const FORMS_INBOX = 'hr@ofwafrica.org';

const WEB3FORMS_ACCESS_KEY = '401515f0-9edb-461e-a8c2-5752b79bd0c5';

/**
 * Sends one submission. Resolves true only when Web3Forms confirms delivery;
 * never pretends to succeed, so a form can always tell the visitor the truth.
 * Replies to the email go straight to the visitor's address.
 */
export async function sendForm(
  subject: string,
  fields: Record<string, string>,
  replyTo?: string,
): Promise<boolean> {
  if (!WEB3FORMS_ACCESS_KEY) return false;

  // Sent as plain form data with no custom headers. A JSON body makes the
  // browser send a CORS pre-check first, which Web3Forms refuses (403), so
  // the submission never leaves the page.
  const body = new FormData();
  body.append('access_key', WEB3FORMS_ACCESS_KEY);
  // one fixed prefix, so a single inbox filter can catch every form
  body.append('subject', `[OFWA website] ${subject}`);
  body.append('from_name', 'OFWA website');
  if (replyTo) body.append('replyto', replyTo);
  Object.entries(fields).forEach(([key, value]) => body.append(key, value));

  try {
    const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
    const data = await response.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}
