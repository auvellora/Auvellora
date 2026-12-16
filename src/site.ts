// Site-wide settings. Change them here and every page follows.

export const EMAIL = "auvellora@gmail.com";

// Social media profiles and the Etsy shop. Linked in the footer (labels FOOT-08 to FOOT-11 in
// i18n/auvellora-sv-review.md) and named in the home page's structured data
// ("sameAs"), so search engines know these profiles and this site are the
// same Auvellora. Put https://auvellora.eu in each profile's website field too.
export const SOCIAL = {
  instagram: "https://www.instagram.com/auvellora/",
  facebook: "https://www.facebook.com/p/Auvellora-61573785141457/",
  pinterest: "https://www.pinterest.com/auvellora/",
  etsy: "https://www.etsy.com/shop/AuvelloraDesign",
};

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
export const POLICIES_UPDATED = "2026-12-03";

// ── CONTACT FORM ──────────────────────────────────────────────
// A static site can't send email by itself, so enquiries go through
// Formspree (formspree.io, account auvellora@gmail.com), which emails each one
// to the inbox. If FORM_ENDPOINT is emptied, "Send enquiry" instead opens the
// visitor's own email app with the message already written out to EMAIL.
export const FORM_ENDPOINT = "https://formspree.io/f/xeakjegk";
