export const notFoundCopy = {
  en: { title: "Page not found", message: "The page may have moved or the address may be incorrect. Explore our automation solutions or get in touch with our team.", home: "Home", products: "Products", contact: "Contact us" },
  fr: { title: "Page introuvable", message: "La page a peut-être été déplacée ou son adresse est incorrecte. Découvrez nos solutions d’automatisation ou contactez notre équipe.", home: "Accueil", products: "Produits", contact: "Nous contacter" },
  de: { title: "Seite nicht gefunden", message: "Die Seite wurde möglicherweise verschoben oder die Adresse ist nicht korrekt. Entdecken Sie unsere Automatisierungslösungen oder kontaktieren Sie unser Team.", home: "Startseite", products: "Produkte", contact: "Kontakt" },
  es: { title: "Página no encontrada", message: "Es posible que la página se haya trasladado o que la dirección sea incorrecta. Explore nuestras soluciones de automatización o contacte con nuestro equipo.", home: "Inicio", products: "Productos", contact: "Contacto" }
};

export function notFoundLinks(locale) {
  const prefix = locale === "en" ? "" : "/" + locale;
  return [prefix || "/", prefix + "/products", prefix + "/contact"];
}

export function notFoundHtml(locale) {
  const copy = notFoundCopy[locale] || notFoundCopy.en;
  const [home, products, contact] = notFoundLinks(locale);
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>${copy.title} | coolyne</title><style>body{margin:0;background:#f4f7fb;color:#102a43;font:16px/1.6 system-ui,sans-serif}main{max-width:680px;margin:0 auto;padding:12vh 24px}header{font-size:21px;font-weight:800;color:#0b2745}h1{font-size:clamp(30px,6vw,50px);line-height:1.15;margin:38px 0 18px}p{color:#40546b}nav{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}a{padding:11px 17px;border:1px solid #1a3f65;border-radius:6px;color:#0b2745;text-decoration:none;font-weight:600}a:first-child{background:#12385f;color:white}a:focus{outline:3px solid #ed842e;outline-offset:3px}</style></head><body><main><header>Coolyne</header><h1>404 — ${copy.title}</h1><p>${copy.message}</p><nav><a href="${home}">${copy.home}</a><a href="${products}">${copy.products}</a><a href="${contact}">${copy.contact}</a></nav></main></body></html>`;
}
