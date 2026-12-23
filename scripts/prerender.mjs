import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.ssr-temp');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const serverEntry = fs.existsSync(path.join(ssrDir, 'entry-server.js'))
  ? path.join(ssrDir, 'entry-server.js')
  : path.join(ssrDir, 'entry-server.mjs');

const { render } = await import(pathToFileURL(serverEntry).href);

const SITE_URL = 'https://nigerianarmyhillcrestestate.vercel.app';

const ROUTES = [
  {
    path: '/',
    title: 'Nigerian Army Hillcrest Estate | Asokoro II, Abuja',
    desc: 'Discover Nigerian Army Hillcrest Estate in Asokoro II, Abuja: 100 hectares of master-planned living, six signature architectural residences, floor plans, and allocation schedules.'
  },
  {
    path: '/residences',
    title: 'Residences & Floor Plans | Nigerian Army Hillcrest Estate',
    desc: 'Explore all six architectural residences, interactive Ground, First, and Second floor plans, and allocation pricing at Nigerian Army Hillcrest Estate.'
  },
  {
    path: '/community',
    title: 'Community Plan & Masterplan | Nigerian Army Hillcrest Estate',
    desc: 'Explore Nigerian Army Hillcrest Estate landscaped corridors, internal road networks, utilities, Phase 1 plot layout, and community amenities in Asokoro II, Abuja.'
  },
  {
    path: '/vision',
    title: 'Vision & Setting | Nigerian Army Hillcrest Estate',
    desc: 'Discover the vision and highland setting of Nigerian Army Hillcrest Estate in Asokoro II, Abuja.'
  },
  {
    path: '/partners',
    title: 'Our Partners | Nigerian Army Hillcrest Estate',
    desc: 'Meet the project partners behind Nigerian Army Hillcrest Estate: Nigerian Army, Sappers Engineering Nigerian Limited (SENL), and City Birds Group.'
  },
  {
    path: '/estate-profile',
    title: 'Estate Profile & FAQ | Nigerian Army Hillcrest Estate',
    desc: 'Explore the Nigerian Army Hillcrest Estate project profile, architectural specification matrix, pricing guide, and frequently asked questions.'
  },
  {
    path: '/contact',
    title: 'Contact Us | Nigerian Army Hillcrest Estate',
    desc: 'Contact the Nigerian Army Hillcrest Estate team in Abuja and Lagos for residence specifications, pricing schedules, and site inspections.'
  },
  {
    path: '/enquiry-document',
    title: 'Official Enquiry Document | Nigerian Army Hillcrest Estate',
    desc: 'Official letterhead property enquiry document for Nigerian Army Hillcrest Estate with Microsoft Word (.doc) export and WhatsApp submission.'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Nigerian Army Hillcrest Estate',
    desc: 'Privacy policy and enquiry data handling guidelines for Nigerian Army Hillcrest Estate.'
  }
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const r of ROUTES) {
  const appHtml = render(r.path);
  let html = template.replace('<!--app-html-->', appHtml);
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(r.title)}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?">/,
    `<meta name="description" content="${escapeAttr(r.desc)}">`
  );
  html = html.replace(
    /<meta property="og:title" content=".*?">/,
    `<meta property="og:title" content="${escapeAttr(r.title)}">`
  );
  html = html.replace(
    /<meta property="og:description" content=".*?">/,
    `<meta property="og:description" content="${escapeAttr(r.desc)}">`
  );
  html = html.replace(
    /<meta property="og:url" content=".*?">/,
    `<meta property="og:url" content="${SITE_URL}${r.path}">`
  );

  if (r.path === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
  } else {
    const slug = r.path.replace(/^\/+/, '');
    fs.writeFileSync(path.join(distDir, `${slug}.html`), html);
    const subDir = path.join(distDir, slug);
    fs.mkdirSync(subDir, { recursive: true });
    fs.writeFileSync(path.join(subDir, 'index.html'), html);
  }
  console.log('Pre-rendered', r.path);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
