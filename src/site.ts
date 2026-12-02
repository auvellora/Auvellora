// Site-wide settings. Change them here and every page follows.

export const EMAIL = "auvellora@gmail.com";

// ── LEGAL DETAILS ─────────────────────────────────────────────
// Shown in the footer, the Privacy Policy and the Terms of Sale. EU and
// Latvian law require a business website to show who runs it. Until a
// company is registered, leave these empty: the pages then name the studio
// ("Auvellora", based in Latvia), and the seller's full name and address go in
// every written offer and invoice. Once registered, fill them in exactly as
// registered (Uzņēmumu reģistrs / VID) and they appear automatically.
export const COMPANY = {
  legalName: "", // e.g. SIA "Auvellora", or the registered name of the sole trader
  regNo: "", // registration number
  address: "", // registered address
  vatNo: "", // VAT number, only if VAT-registered; leave empty otherwise
};

// Date shown at the top of the Privacy Policy and Terms of Sale, written as
// year-month-day. Each language shows it in its own way ("2 December 2026",
// "2 december 2026").
export const POLICIES_UPDATED = "2026-12-02";

// ── CONTACT FORM ──────────────────────────────────────────────
// A static site can't send email by itself. Until FORM_ENDPOINT is set,
// "Send enquiry" opens the visitor's own email app with the message already
// written out to EMAIL, so no enquiry is lost.
//
// To receive enquiries straight from the form instead:
//   Formspree: create a free form at formspree.io and paste its URL here,
//              e.g. "https://formspree.io/f/abcdwxyz".
//   Netlify:   if the site is hosted on Netlify, Netlify Forms works too.
export const FORM_ENDPOINT = "";
