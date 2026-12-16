import { jsPDF } from 'jspdf';
import { ESTATE_NAME, OFFICES } from '../data/estateData';

let cachedLogos = null;

async function fetchImageDataUrl(url) {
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

export async function preloadLetterheadLogos() {
  if (cachedLogos) return cachedLogos;
  const [army, senl, city] = await Promise.all([
    fetchImageDataUrl('/assets/images/nigerian-army-logo.png'),
    fetchImageDataUrl('/assets/images/senl-logo.png'),
    fetchImageDataUrl('/assets/images/city-birds-logo.png')
  ]);
  cachedLogos = { army, senl, city };
  return cachedLogos;
}

export function buildWhatsappText(data) {
  return [
    `*${ESTATE_NAME.toUpperCase()} | OFFICIAL ENQUIRY*`,
    `Reference: ${data.ref}`,
    `Date: ${data.date}`,
    '',
    `Applicant Name: ${data.name}`,
    `Telephone / WhatsApp: ${data.phone}`,
    `Eligibility Track: ${data.track}`,
    `Payment Schedule: ${data.plan}`,
    `Selected Property / Topic: ${data.interest}`,
    '',
    'Message:',
    data.message || 'Requesting allocation guidelines, availability, and site inspection scheduling.'
  ].join('\n');
}

export function downloadEnquiryPdfSync(data, logos) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  const activeLogos = logos || cachedLogos || {};

  // Letterhead Logos
  let logoX = margin;
  if (activeLogos.army) {
    doc.addImage(activeLogos.army, 'PNG', logoX, 14, 17, 17);
    logoX += 21;
  }
  if (activeLogos.senl) {
    doc.addImage(activeLogos.senl, 'PNG', logoX, 14.5, 19, 16);
    logoX += 23;
  }
  if (activeLogos.city) {
    doc.addImage(activeLogos.city, 'PNG', logoX, 16, 26, 13);
  }

  // Right Letterhead Title Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text(ESTATE_NAME.toUpperCase(), pageWidth - margin, 19, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Asokoro II, Abuja · Federal Capital Territory', pageWidth - margin, 24, { align: 'right' });
  doc.text('Nigerian Army · SENL · City Birds Group', pageWidth - margin, 28.5, { align: 'right' });

  // Header Rule
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.6);
  doc.line(margin, 35, pageWidth - margin, 35);

  // Reference & Date
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Reference: ${data.ref}`, margin, 43);
  doc.text(`Date: ${data.date}`, pageWidth - margin, 43, { align: 'right' });

  // Recipient Address
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('To:', margin, 53);
  doc.setFont('helvetica', 'normal');
  doc.text('The Allocation & Marketing Desk', margin + 8, 53);
  doc.text(ESTATE_NAME, margin, 58);
  doc.text('Plot 1911 Queen Idia Street, Asokoro, Abuja', margin, 63);

  // Title Banner
  doc.setFillColor(245, 247, 249);
  doc.rect(margin, 70, contentWidth, 10, 'F');
  doc.setFillColor(12, 89, 62);
  doc.rect(margin, 70, 2.2, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('OFFICIAL PROPERTY ALLOCATION & ENQUIRY BRIEF', margin + 6, 76.5);

  // Structured Details Table
  const rows = [
    ['Applicant Full Name', data.name || 'Not provided'],
    ['Phone / WhatsApp Number', data.phone || 'Not provided'],
    ['Eligibility Track', data.track || 'General Public'],
    ['Payment Schedule Preference', data.plan || 'Outright'],
    ['Selected Residence / Topic', data.interest || 'General estate enquiry']
  ];

  let y = 86;
  const labelW = 58;
  const valueW = contentWidth - labelW;
  doc.setLineWidth(0.25);
  doc.setDrawColor(203, 213, 225);

  for (const [label, value] of rows) {
    const valLines = doc.splitTextToSize(String(value), valueW - 6);
    const rowH = Math.max(9, valLines.length * 5 + 4);

    doc.setFillColor(248, 250, 252);
    doc.rect(margin, y, labelW, rowH, 'FD');
    doc.setFillColor(255, 255, 255);
    doc.rect(margin + labelW, y, valueW, rowH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(label, margin + 3, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(valLines, margin + labelW + 3, y + 6);
    y += rowH;
  }

  // Applicant Notes Section
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Applicant Notes & Enquiry Message', margin, y);

  y += 4;
  const msgText = data.message || 'Requesting allocation guidelines, current availability, and site inspection scheduling.';
  const msgLines = doc.splitTextToSize(msgText, contentWidth - 8);
  const boxH = Math.max(24, msgLines.length * 5 + 8);
  doc.setFillColor(255, 255, 255);
  doc.rect(margin, y, contentWidth, boxH, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(msgLines, margin + 4, y + 6.5);

  // Footer Offices
  const footerY = 258;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, footerY, pageWidth - margin, footerY);

  const abuja = OFFICES[0];
  const lagos = OFFICES[1];

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(abuja.city, margin, footerY + 6);
  doc.text(lagos.city, margin + contentWidth / 2 + 4, footerY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  const abujaLines = doc.splitTextToSize(`${abuja.entity}\n${abuja.address}\nTel: ${abuja.phones.join(' | ')}`, contentWidth / 2 - 4);
  const lagosLines = doc.splitTextToSize(`${lagos.entity}\n${lagos.address}\nTel: ${lagos.phones.join(' | ')}`, contentWidth / 2 - 4);
  doc.text(abujaLines, margin, footerY + 10.5);
  doc.text(lagosLines, margin + contentWidth / 2 + 4, footerY + 10.5);

  const filename = `${data.ref}-Nigerian-Army-Hillcrest-Enquiry.pdf`;
  doc.save(filename);
  return filename;
}
