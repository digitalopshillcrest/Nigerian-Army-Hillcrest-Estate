import { ESTATE_NAME, OFFICES } from '../data/estateData';

async function imageToDataUrl(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildWhatsappText(data) {
  return [
    `*${ESTATE_NAME.toUpperCase()} | OFFICIAL ENQUIRY*`,
    `Reference: ${data.ref}`,
    `Date: ${data.date}`,
    '',
    `Applicant Name: ${data.name}`,
    `Telephone / WhatsApp: ${data.phone}`,
    `Allocation Track: ${data.track}`,
    `Payment Plan: ${data.plan}`,
    `Selected Property / Topic: ${data.interest}`,
    '',
    'Message:',
    data.message || 'Requesting allocation guidelines, availability, and site inspection scheduling.'
  ].join('\n');
}

export async function generateEnquiryDocBlob(data) {
  const [armyUri, senlUri, cityUri] = await Promise.all([
    imageToDataUrl('/assets/images/nigerian-army-logo.png'),
    imageToDataUrl('/assets/images/senl-logo.png'),
    imageToDataUrl('/assets/images/city-birds-logo.png')
  ]);

  const abuja = OFFICES[0];
  const lagos = OFFICES[1];

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${escapeHtml(ESTATE_NAME)} Property Enquiry (${escapeHtml(data.ref)})</title>
<style>
  body { font-family: Calibri, Arial, sans-serif; color: #0f172a; margin: 36pt; line-height: 1.5; }
  .letterhead { width: 100%; border-bottom: 2pt solid #0f172a; padding-bottom: 12pt; margin-bottom: 16pt; }
  .org-title { font-size: 14pt; font-weight: bold; color: #0f172a; }
  .org-sub { font-size: 9pt; color: #475569; }
  .doc-banner { background: #f1f5f9; border-left: 3pt solid #0c593e; padding: 8pt 12pt; font-size: 11pt; font-weight: bold; margin: 14pt 0; }
  .spec-table { width: 100%; border-collapse: collapse; margin-top: 10pt; font-size: 10pt; }
  .spec-table th, .spec-table td { border: 1pt solid #cbd5e1; padding: 7pt 10pt; text-align: left; vertical-align: top; }
  .spec-table th { width: 34%; background: #f8fafc; font-weight: bold; color: #0f172a; }
  .message-box { border: 1pt solid #cbd5e1; padding: 10pt 12pt; margin-top: 12pt; font-size: 10pt; white-space: pre-wrap; }
  .footer-table { width: 100%; border-top: 1pt solid #cbd5e1; margin-top: 24pt; padding-top: 10pt; font-size: 8.5pt; color: #475569; }
</style>
</head>
<body>
  <table class="letterhead">
    <tr>
      <td style="vertical-align: middle;">
        ${armyUri ? `<img src="${armyUri}" width="52" height="52" alt="Nigerian Army" style="margin-right:10pt;">` : ''}
        ${senlUri ? `<img src="${senlUri}" width="64" height="54" alt="SENL" style="margin-right:10pt;">` : ''}
        ${cityUri ? `<img src="${cityUri}" width="92" height="45" alt="City Birds Group">` : ''}
      </td>
      <td style="text-align: right; vertical-align: middle;">
        <div class="org-title">${escapeHtml(ESTATE_NAME.toUpperCase())}</div>
        <div class="org-sub">Asokoro II, Abuja · Federal Capital Territory</div>
        <div class="org-sub">Developed in partnership with Nigerian Army, SENL &amp; City Birds Group</div>
      </td>
    </tr>
  </table>

  <table style="width:100%; font-size:9.5pt; color:#334155; margin-bottom:10pt;">
    <tr>
      <td><strong>Reference:</strong> ${escapeHtml(data.ref)}</td>
      <td style="text-align:right;"><strong>Date:</strong> ${escapeHtml(data.date)}</td>
    </tr>
  </table>

  <p style="font-size:10pt; margin:0 0 10pt;">
    <strong>To:</strong> The Allocation &amp; Marketing Desk<br>
    ${escapeHtml(ESTATE_NAME)}<br>
    Plot 1911 Queen Idia Street, Asokoro, Abuja
  </p>

  <div class="doc-banner">OFFICIAL PROPERTY ALLOCATION &amp; ENQUIRY BRIEF</div>

  <table class="spec-table">
    <tr><th>Applicant Full Name</th><td>${escapeHtml(data.name)}</td></tr>
    <tr><th>Phone / WhatsApp Number</th><td>${escapeHtml(data.phone)}</td></tr>
    <tr><th>Eligibility Track</th><td>${escapeHtml(data.track)}</td></tr>
    <tr><th>Payment Schedule Preference</th><td>${escapeHtml(data.plan)}</td></tr>
    <tr><th>Selected Residence / Topic</th><td>${escapeHtml(data.interest)}</td></tr>
  </table>

  <p style="font-size:10pt; font-weight:bold; margin:16pt 0 4pt;">Applicant Notes &amp; Enquiry Message</p>
  <div class="message-box">${escapeHtml(data.message || 'Requesting allocation guidelines, availability, and site inspection scheduling.')}</div>

  <table class="footer-table">
    <tr>
      <td style="width:50%; vertical-align:top; padding-right:12pt;">
        <strong>${escapeHtml(abuja.city)}</strong><br>
        ${escapeHtml(abuja.entity)}<br>
        ${escapeHtml(abuja.address)}<br>
        Tel: ${escapeHtml(abuja.phones.join(' | '))}
      </td>
      <td style="width:50%; vertical-align:top;">
        <strong>${escapeHtml(lagos.city)}</strong><br>
        ${escapeHtml(lagos.entity)}<br>
        ${escapeHtml(lagos.address)}<br>
        Tel: ${escapeHtml(lagos.phones.join(' | '))}
      </td>
    </tr>
  </table>
</body>
</html>`;

  return new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
}
