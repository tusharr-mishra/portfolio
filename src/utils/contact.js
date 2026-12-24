/**
 * Pure contact validation and mailto URL builder.
 * Sanitizes control characters before constructing mailto links.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Strips CR/LF characters to prevent header injection in mailto URLs.
 * @param {string} value
 */
export function sanitizeSingleLine(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

/**
 * Validates contact form fields.
 * @param {{ name: string, email: string, message: string }} form
 * @returns {{ valid: boolean, error: string }}
 */
export function validateContactForm(form) {
  const name = sanitizeSingleLine(form?.name);
  const email = sanitizeSingleLine(form?.email);
  const message = String(form?.message ?? "").trim();

  if (name.length < 2) {
    return { valid: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return { valid: false, error: "Please include a brief message (at least 10 characters)." };
  }
  return { valid: true, error: "" };
}

/**
 * Builds a properly URL-encoded mailto URI from validated form data.
 * @param {string} recipient
 * @param {{ name: string, email: string, message: string }} form
 */
export function buildMailtoUrl(recipient, form) {
  const name = sanitizeSingleLine(form.name) || "Recruiter";
  const email = sanitizeSingleLine(form.email);
  const message = String(form.message ?? "").trim();

  const subject = encodeURIComponent(`Inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
