const WHATSAPP_NUMBER = '917217886233';
const RECENT_SUBMISSION_KEY = 'jbg_recent_submission_v1';

/**
 * Clean user-provided values so stray WhatsApp formatting characters cannot
 * break bold *...* wrapping across lines.
 */
function cleanValue(text) {
  return String(text || '').replace(/\*/g, '').trim();
}

/**
 * Split multi-line values cleanly and return trimmed non-empty display lines.
 */
export function getSubmissionMessageLines(submission) {
  if (!submission) {
    return [
      'Hello JB Gupta & Associates,',
      'I would like to connect regarding your CA firm services.',
    ];
  }

  const msgLines = (cleanValue(submission.message) || 'N/A')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return [
    'Hello JB Gupta & Associates,',
    '',
    'I just submitted a consultation inquiry on your website:',
    `Name: ${cleanValue(submission.name) || 'N/A'}`,
    `Phone: ${cleanValue(submission.phone) || 'N/A'}`,
    `Email: ${cleanValue(submission.email) || 'N/A'}`,
    `Company: ${cleanValue(submission.company) || 'N/A'}`,
    `Role: ${cleanValue(submission.role) || 'N/A'}`,
    `Message: ${msgLines[0] || 'N/A'}`,
    ...msgLines.slice(1),
    '',
    'Please connect with me at your convenience.',
  ];
}

/**
 * Wrap every non-empty line in WhatsApp *bold* markers so the pre-filled
 * message arrives completely bold inside WhatsApp.
 */
export function formatSubmissionWhatsAppText(submission) {
  return getSubmissionMessageLines(submission)
    .map((line) => {
      const trimmed = line.trim();
      return trimmed ? `*${trimmed}*` : '';
    })
    .join('\n');
}

/**
 * Build a clickable wa.me URL targeting +91 7217886233 with a URL-encoded message.
 */
export function buildWhatsAppUrl(messageText) {
  const clean = (messageText || '').trim();
  if (!clean) {
    return `https://wa.me/${WHATSAPP_NUMBER}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(clean)}`;
}

/**
 * Persist the latest form submission briefly in browser storage so /thank-you
 * works seamlessly across navigation or page refreshes.
 */
export function saveRecentSubmission(submission) {
  try {
    sessionStorage.setItem(RECENT_SUBMISSION_KEY, JSON.stringify(submission));
  } catch {
    // Ignore storage unavailability in private browsing modes
  }
}

export function loadRecentSubmission() {
  try {
    const raw = sessionStorage.getItem(RECENT_SUBMISSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
