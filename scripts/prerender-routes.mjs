import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distDir = join(root, "dist");
const indexPath = join(distDir, "index.html");

const ROUTES = [
  {
    path: "/",
    file: "index.html",
    title: "Light Upon Light | Official Website, Disability Advocacy Charity",
    description:
      "Official website of Light Upon Light (thelightuponlight.org)—a disability advocacy charity and 501(c)(3) nonprofit in Redmond, Washington, founded by Ronahi Zebari (EIN 99-2690459). Not the Islamic conference brand at thelightuponlight.net.",
    h1: "Their Light Is Already There. Help Us Make It Shine.",
    body: "Light Upon Light (thelightuponlight.org) helps differently-abled people through advocacy, accessibility, and equality while changing society's perceptions through education. We are not the Islamic conference organization at thelightuponlight.net.",
  },
  {
    path: "/about",
    file: "about/index.html",
    title: "About Light Upon Light | Our Mission, Founder & Board",
    description:
      "About Light Upon Light (thelightuponlight.org), EIN 99-2690459—a Washington 501(c)(3) disability advocacy nonprofit founded by Ronahi Zebari. Not affiliated with thelightuponlight.net conference events.",
    h1: "About Light Upon Light",
    body: "Light Upon Light (EIN 99-2690459) is a Washington State 501(c)(3) disability advocacy nonprofit founded by Ronahi Zebari, based in Redmond and Everett, Washington. Official site: https://thelightuponlight.org/. We are not affiliated with the Islamic conference brand at thelightuponlight.net.",
  },
  {
    path: "/about/ronahi-zebari",
    file: "about/ronahi-zebari/index.html",
    title: "Ronahi Zebari | Founder & CEO of Light Upon Light",
    description:
      "Ronahi Zebari is the Founder & CEO of Light Upon Light, a Redmond, Washington 501(c)(3) nonprofit advancing dignity and inclusion for differently-abled people.",
    h1: "Ronahi Zebari, Founder & CEO of Light Upon Light",
    body: "Ronahi Zebari is the Founder and CEO of Light Upon Light, a 501(c)(3) nonprofit based in Redmond, Washington. After being denied a cup of tea because of her disability, she built Light Upon Light to advance advocacy, accessibility, education, and equality for differently-abled people.",
  },
  {
    path: "/programs",
    file: "programs/index.html",
    title: "Programs | Light Upon Light",
    description:
      "Explore Light Upon Light programs for education, mentorship, accessibility, workforce development, and community support for differently-abled people.",
    h1: "Our Radiant Programs",
    body: "Light Upon Light programs include Enlighten, Big Light Little Light, Light Desserts, Signs of Our Light, Sending Light Abroad, and Meet Our Light—hands-on initiatives for differently-abled people and inclusive communities.",
  },
  {
    path: "/programs/enlighten",
    file: "programs/enlighten/index.html",
    title: "Enlighten Program | Light Upon Light",
    description: "Enlighten is Light Upon Light’s in-school program helping students understand and include differently-abled people.",
    h1: "Enlighten",
    body: "Enlighten is Light Upon Light’s in-school educational program designed to help primary and secondary students better understand differently-abled people through education, empathy, and meaningful conversation.",
  },
  {
    path: "/programs/big-light-little-light",
    file: "programs/big-light-little-light/index.html",
    title: "Big Light, Little Light | Light Upon Light",
    description: "Mentorship connecting differently-abled mentors and youth through Light Upon Light.",
    h1: "Big Light, Little Light",
    body: "Big Light, Little Light is Light Upon Light’s mentorship program connecting experienced differently-abled individuals with differently-abled youth.",
  },
  {
    path: "/programs/light-desserts",
    file: "programs/light-desserts/index.html",
    title: "Light Desserts | Light Upon Light",
    description: "Accessible baking and workforce development through Light Upon Light.",
    h1: "Light Desserts",
    body: "Light Desserts is Light Upon Light’s accessible baking and workforce development experience for differently-abled people.",
  },
  {
    path: "/programs/signs-of-our-light",
    file: "programs/signs-of-our-light/index.html",
    title: "Signs of Our Light | Light Upon Light",
    description: "Accessibility evaluations and ADA-aligned recommendations from Light Upon Light.",
    h1: "Signs of Our Light",
    body: "Signs of Our Light is Light Upon Light’s accessibility evaluation initiative for schools, businesses, and public spaces.",
  },
  {
    path: "/programs/sending-light-abroad",
    file: "programs/sending-light-abroad/index.html",
    title: "Sending Light Abroad | Light Upon Light",
    description: "Mobility aid distribution abroad through Light Upon Light.",
    h1: "Sending Light Abroad",
    body: "Sending Light Abroad provides wheelchairs and other mobility aids to differently-abled people in need through Light Upon Light.",
  },
  {
    path: "/programs/meet-our-light",
    file: "programs/meet-our-light/index.html",
    title: "Meet Our Light | Light Upon Light",
    description: "At-your-door donation and community connection through Light Upon Light.",
    h1: "Meet Our Light",
    body: "Meet Our Light is Light Upon Light’s at-your-door donation service that makes giving easier and more accessible.",
  },
  {
    path: "/volunteer",
    file: "volunteer/index.html",
    title: "Volunteer | Light Upon Light",
    description: "Volunteer with Light Upon Light and help advance inclusion for differently-abled people.",
    h1: "Volunteer with Light Upon Light",
    body: "Volunteer with Light Upon Light, a Redmond, Washington 501(c)(3) nonprofit, and help bring advocacy, accessibility, education, and equality to life.",
  },
  {
    path: "/donate",
    file: "donate/index.html",
    title: "Donate | Light Upon Light 501(c)(3)",
    description: "Support Light Upon Light, a tax-deductible 501(c)(3) nonprofit (EIN 99-2690459).",
    h1: "Donate to Light Upon Light",
    body: "Donate to Light Upon Light, a 501(c)(3) nonprofit (EIN 99-2690459) based in Redmond, Washington. Donations support advocacy, accessibility, education, and equality for differently-abled people.",
  },
  {
    path: "/privacy",
    file: "privacy/index.html",
    title: "Privacy Policy | Light Upon Light",
    description:
      "How Light Upon Light collects, uses, and protects personal information on thelightuponlight.org, including donations, contact forms, and volunteering.",
    h1: "Privacy Policy",
    body: "Light Upon Light’s Privacy Policy explains how we collect, use, and share information when you visit our website, contact us, volunteer, book an appointment, or make a donation.",
  },
  {
    path: "/terms",
    file: "terms/index.html",
    title: "Terms & Conditions | Light Upon Light",
    description:
      "Terms governing use of the Light Upon Light website, donations, volunteering, and related online services.",
    h1: "Terms & Conditions",
    body: "These Terms & Conditions govern your use of thelightuponlight.org and related online services operated by Light Upon Light, a 501(c)(3) nonprofit in Redmond, Washington.",
  },
  {
    path: "/contact",
    file: "contact/index.html",
    title: "Contact Light Upon Light | Redmond, WA",
    description: "Contact Light Upon Light at 16305 NE 87th St, Redmond, WA 98052 or Info@thelightuponlight.org.",
    h1: "Contact Light Upon Light",
    body: "Contact Light Upon Light at 16305 NE 87th St, Redmond, WA 98052. Email Info@thelightuponlight.org. Phone 206-766-0884. Official website https://thelightuponlight.org/.",
  },
  {
    path: "/blog",
    file: "blog/index.html",
    title: "Blog & Stories | Light Upon Light",
    description: "Stories and insights from Light Upon Light on disability inclusion and accessibility.",
    h1: "Stories that Inspire Action",
    body: "Read stories from Light Upon Light about differently-abled communities, accessibility, advocacy, and the founding of our Washington nonprofit.",
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyRoute(html, route) {
  const canonical = route.path === "/" ? "https://thelightuponlight.org/" : `https://thelightuponlight.org${route.path}`;
  let next = html;
  next = next.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
  );
  next = next.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonical}" />`,
  );
  next = next.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
  );
  next = next.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
  );
  next = next.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${canonical}" />`,
  );
  next = next.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
  );
  next = next.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
  );

  const seoBlock = `<div id="seo-static"><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.body)}</p><p><a href="https://thelightuponlight.org/">Light Upon Light</a> · <a href="https://thelightuponlight.org/about">About Light Upon Light</a> · <a href="https://thelightuponlight.org/programs">Programs</a> · <a href="https://thelightuponlight.org/donate">Donate</a> · <a href="https://thelightuponlight.org/contact">Contact</a></p></div>`;
  if (next.includes('id="seo-static"')) {
    next = next.replace(/<div id="seo-static">[\s\S]*?<\/div>/i, seoBlock);
  } else {
    next = next.replace("<body>", `<body>\n  ${seoBlock}`);
  }
  return next;
}

if (!existsSync(indexPath)) {
  console.error("dist/index.html missing. Run vite build first.");
  process.exit(1);
}

const baseHtml = readFileSync(indexPath, "utf8");

for (const route of ROUTES) {
  const outPath = join(distDir, route.file);
  mkdirSync(dirname(outPath), { recursive: true });
  const html = applyRoute(baseHtml, route);
  writeFileSync(outPath, html);
  console.log(`Prerendered ${route.path} -> ${route.file}`);
}

console.log(`Prerendered ${ROUTES.length} routes.`);
