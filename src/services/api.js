import { createClient } from '@supabase/supabase-js';

const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL?.trim();
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const STORAGE_KEYS = {
  inquiries: 'jbg_ca_inquiries',
};

function saveLocalRecord(key, record) {
  try {
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const updated = [
      { ...record, id: crypto.randomUUID(), created_at: new Date().toISOString() },
      ...existing,
    ];
    localStorage.setItem(key, JSON.stringify(updated));
    return updated[0];
  } catch {
    return record;
  }
}

/**
 * Format phone values starting with + (e.g. "+91 8376040859" -> "(+91) 8376040859")
 * and escape leading =/-/@ before sending to Google Sheets so appendRow() does
 * not misinterpret phone numbers as spreadsheet formulas (#ERROR!).
 */
function formatSheetSafeCell(value) {
  if (value === null || value === undefined) return value;
  const trimmed = String(value).trim();
  if (!trimmed) return trimmed;
  if (/^\+(\d{1,4})\s*(.*)$/.test(trimmed)) {
    return trimmed.replace(/^\+(\d{1,4})\s*(.*)$/, (_, code, rest) =>
      rest ? `(+${code}) ${rest}` : `(+${code})`
    );
  }
  if (/^[=+\-@]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

async function postToGoogleSheets(payload) {
  const safePayload = Object.fromEntries(
    Object.entries(payload).map(([key, val]) => [
      key,
      typeof val === 'string' ? formatSheetSafeCell(val) : val,
    ])
  );

  const res = await fetch(googleScriptUrl, {
    method: 'POST',
    // text/plain avoids CORS preflight OPTIONS errors with Google Apps Script Web Apps
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(safePayload),
  });

  if (!res.ok) {
    throw new Error('Could not reach Google Sheets webhook.');
  }

  const text = await res.text();
  if (text) {
    try {
      const parsed = JSON.parse(text);
      if (parsed.ok === false) {
        throw new Error(parsed.error || 'Google Sheets submission failed.');
      }
    } catch (err) {
      if (err instanceof SyntaxError) return;
      throw err;
    }
  }
}

export async function submitContactInquiry(payload) {
  const row = {
    full_name: payload.name.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    company_name: payload.company.trim(),
    role_title: payload.role ? payload.role.trim() : null,
    message: payload.message ? payload.message.trim() : null,
    source_page: payload.source || 'contact_page',
  };

  if (googleScriptUrl) {
    await postToGoogleSheets({ submissionType: 'contact', ...row });
    saveLocalRecord(STORAGE_KEYS.inquiries, row);
    return { persistedTo: 'google_sheets', record: row };
  }

  if (supabase) {
    const { error } = await supabase.from('contact_inquiries').insert([row]);
    if (error) throw new Error(error.message);
    return { persistedTo: 'supabase', record: row };
  }

  const saved = saveLocalRecord(STORAGE_KEYS.inquiries, row);
  return { persistedTo: 'local', record: saved };
}
