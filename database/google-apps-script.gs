/**
 * JB Gupta & Associates — Google Sheets + Email Lead Capture Script
 *
 * FIRST-TIME SETUP:
 * 1. Open Google Sheets (https://sheets.new) signed in ONLY with jbguptaassociates@gmail.com
 * 2. Go to Extensions -> Apps Script
 * 3. Replace any existing code with this entire script and click Save
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
 *
 * UPDATING AN EXISTING DEPLOYMENT (Keeps the exact same URL!):
 * 1. Paste this updated code into Apps Script and Save
 * 2. Click Deploy -> Manage deployments -> Edit (pencil icon)
 * 3. Under Version, choose "New version" -> click Deploy
 */

const NOTIFY_EMAIL = 'jbguptaassociates@gmail.com';
const TIMEZONE = 'Asia/Kolkata';

function getOrCreateSheet(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function escapeSheetFormula(value) {
  const str = String(value === null || value === undefined ? '' : value);
  // Leading +, =, -, or @ triggers formula parsing (#ERROR!) in Google Sheets
  if (/^[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function escapeCsvCell(value) {
  const str = String(value === null || value === undefined ? '' : value);
  if (/[",\r\n]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function buildUpdatedCsvAttachment(sheet, fileName) {
  const values = sheet.getDataRange().getDisplayValues();
  const csvLines = values.map(function (row) {
    return row.map(escapeCsvCell).join(',');
  });
  // UTF-8 BOM ensures Excel opens special characters and Indian currency/punctuation cleanly
  const csvContent = '\uFEFF' + csvLines.join('\r\n');
  return Utilities.newBlob(csvContent, 'text/csv;charset=utf-8', fileName);
}

function escapeHtml(text) {
  return String(text === null || text === undefined ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSubmissionSpec(data, timestamp) {
  if (data.submissionType === 'job_application') {
    const fields = [
      ['Position Applied', data.job_title || 'N/A'],
      ['Applicant Name', data.applicant_name || 'N/A'],
      ['Email', data.email || 'N/A'],
      ['Phone', data.phone || 'N/A'],
      ['Qualification', data.qualification || 'N/A'],
      ['Experience', data.experience_years || 'N/A'],
      ['LinkedIn / Resume', data.portfolio_or_linkedin || 'N/A'],
      ['Note', data.cover_note || 'N/A'],
      ['Submitted At (IST)', timestamp],
    ];
    return {
      sheetName: 'Job_Applications',
      csvFileName: 'JB_Gupta_Job_Applications_Updated.csv',
      headers: [
        'Timestamp (IST)',
        'Position Applied',
        'Applicant Name',
        'Email',
        'Phone',
        'Qualification',
        'Experience',
        'LinkedIn / Resume',
        'Note',
      ],
      row: [
        timestamp,
        data.job_title || '',
        data.applicant_name || '',
        data.email || '',
        data.phone || '',
        data.qualification || '',
        data.experience_years || '',
        data.portfolio_or_linkedin || '',
        data.cover_note || '',
      ],
      subject:
        'New Career Application: ' +
        (data.job_title || 'Position') +
        ' — ' +
        (data.applicant_name || 'Candidate'),
      heading: 'New Career Application Received',
      replyTo: (data.email || '').trim() || NOTIFY_EMAIL,
      fields: fields,
    };
  }

  const fields = [
    ['Name', data.full_name || 'N/A'],
    ['Company', data.company_name || 'N/A'],
    ['Role', data.role_title || 'N/A'],
    ['Email', data.email || 'N/A'],
    ['Phone', data.phone || 'N/A'],
    ['Message', data.message || 'N/A'],
    ['Source Page', data.source_page || 'contact_page'],
    ['Submitted At (IST)', timestamp],
  ];

  return {
    sheetName: 'Client_Inquiries',
    csvFileName: 'JB_Gupta_Client_Inquiries_Updated.csv',
    headers: [
      'Timestamp (IST)',
      'Name',
      'Email',
      'Phone',
      'Company',
      'Role',
      'Message',
      'Source',
    ],
    row: [
      timestamp,
      data.full_name || '',
      data.email || '',
      data.phone || '',
      data.company_name || '',
      data.role_title || '',
      data.message || '',
      data.source_page || 'contact_page',
    ],
    subject:
      'New Consultation Inquiry from ' +
      (data.full_name || 'Visitor') +
      (data.company_name ? ' (' + data.company_name + ')' : ''),
    heading: 'New Consultation Inquiry Received',
    replyTo: (data.email || '').trim() || NOTIFY_EMAIL,
    fields: fields,
  };
}

function sendNotificationEmail(spec, sheet, ss) {
  const tabUrl = ss.getUrl() + '#gid=' + sheet.getSheetId();
  const totalRows = Math.max(sheet.getLastRow() - 1, 0);

  const plainLines = spec.fields.map(function (pair) {
    return pair[0] + ': ' + pair[1];
  });
  const plainBody =
    spec.heading +
    ' on JB Gupta & Associates website:\n\n' +
    plainLines.join('\n') +
    '\n\n----------------------------------------\n' +
    'Google Sheet Name: ' +
    ss.getName() +
    '\nSheet Tab: ' +
    spec.sheetName +
    ' (Total entries: ' +
    totalRows +
    ')\nOpen Live Updated Google Sheet:\n' +
    tabUrl +
    '\n\nThe updated spreadsheet CSV is also attached to this email.';

  const tableRowsHtml = spec.fields
    .map(function (pair) {
      return (
        '<tr>' +
        '<td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#0b1f3a;width:160px;">' +
        escapeHtml(pair[0]) +
        '</td>' +
        '<td style="padding:8px 12px;border:1px solid #e2e8f0;color:#1e293b;white-space:pre-line;">' +
        escapeHtml(pair[1]) +
        '</td>' +
        '</tr>'
      );
    })
    .join('');

  const htmlBody =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">' +
    '<div style="background:#0b1f3a;color:#ffffff;padding:18px 24px;border-radius:8px 8px 0 0;">' +
    '<h2 style="margin:0;font-size:18px;">' +
    escapeHtml(spec.heading) +
    '</h2>' +
    '<p style="margin:4px 0 0;font-size:12px;color:#cbd5e1;">JB Gupta &amp; Associates • Sheet: ' +
    escapeHtml(ss.getName()) +
    ' (' +
    escapeHtml(spec.sheetName) +
    ' • ' +
    totalRows +
    ' total)</p>' +
    '</div>' +
    '<div style="padding:20px 24px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 8px 8px;background:#ffffff;">' +
    '<table style="width:100%;border-collapse:collapse;font-size:14px;">' +
    tableRowsHtml +
    '</table>' +
    '<div style="margin-top:20px;">' +
    '<a href="' +
    escapeHtml(tabUrl) +
    '" style="display:inline-block;background:#0e7c66;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:6px;font-size:14px;">Open Live Updated Google Sheet</a>' +
    '</div>' +
    '<p style="margin-top:14px;font-size:12px;color:#64748b;">An updated CSV copy (<strong>' +
    escapeHtml(spec.csvFileName) +
    '</strong>) is attached to this email.</p>' +
    '</div>' +
    '</div>';

  const csvBlob = buildUpdatedCsvAttachment(sheet, spec.csvFileName);

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: spec.replyTo || NOTIFY_EMAIL,
    subject: spec.subject,
    body: plainBody,
    htmlBody: htmlBody,
    attachments: [csvBlob],
  });
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, status: 'JB Gupta & Associates webhook active' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: TIMEZONE });

    const spec = buildSubmissionSpec(data, timestamp);
    const sheet = getOrCreateSheet(ss, spec.sheetName, spec.headers);
    sheet.appendRow(spec.row.map(escapeSheetFormula));
    SpreadsheetApp.flush();

    sendNotificationEmail(spec, sheet, ss);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional helper: Select "emailMySheetLinkNow" in the Apps Script toolbar and click Run
 * to email yourself the exact link + current CSV of this spreadsheet right away.
 */
function emailMySheetLinkNow() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  const url = ss.getUrl();
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'Your JB Gupta Website Leads Google Sheet Link: ' + ss.getName(),
    body:
      'Here is your connected Google Sheet for JB Gupta & Associates:\n\n' +
      'Sheet Name: ' +
      ss.getName() +
      '\nDirect Link: ' +
      url,
    attachments: [buildUpdatedCsvAttachment(sheet, 'JB_Gupta_Leads_Snapshot.csv')],
  });
}
