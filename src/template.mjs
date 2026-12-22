import { localeOrder, locales, projects } from "./content.mjs";

const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]));
const json = value => JSON.stringify(value).replace(/</g, "\\u003c");
const site = "https://nuts.bid";
const social = "https://www.linkedin.com/in/kirill-goncharik/";
const assetVersion = "dec22f";
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const brand = '<img src="/brand/acorn.svg" alt="" width="34" height="34"><span>NUTS<span class="dot">.</span>BID</span>';
const index = i => String(i + 1).padStart(2,"0");

function head(c, gaId, policy) {
  const suffix = policy ? "privacy/" : "";
  const canonical = site + c.route + suffix;
  const title = esc(policy ? c.privacy.title + " — Nuts.bid" : c.title);
  const description = esc(policy ? c.privacy.intro : c.description);
  const alternates = [...localeOrder,"x-default"].map(k => `<link rel="alternate" hreflang="${locales[k]?.htmlLang || k}" href="${site}${(locales[k] || locales.en).route}${suffix}">`).join("\n");
  const schema = { "@context":"https://schema.org", "@type":"Organization", name:"Nuts.bid", url:site,
    logo:site+"/brand/acorn.svg", email:"hello@nuts.bid", description:locales.en.description,
    founder:{"@type":"Person",name:"Kirill Goncharik",sameAs:social} };
  return `<!doctype html>
<html lang="${c.htmlLang}" data-locale="${c.code}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#f8f7f2">
<meta name="robots" content="${c.indexable ? "index,follow,max-image-preview:large" : "noindex,follow"}">
<link rel="canonical" href="${canonical}">
${alternates}
<meta property="og:site_name" content="Nuts.bid">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site}/brand/cartridge-v1.webp">
<meta property="og:image:width" content="1060"><meta property="og:image:height" content="1060">
<meta name="twitter:card" content="summary">
<meta name="ga-measurement-id" content="${esc(gaId)}">
<link rel="icon" href="/brand/acorn.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css?v=${assetVersion}">
<script type="application/ld+json">${json(schema)}</script>
</head>`;
}

function header(c, policy = false) {
  const links = localeOrder.map(code => {
    const l = locales[code];
    return `<a href="${l.route}${policy ? "privacy/" : ""}" data-locale-link lang="${l.htmlLang}" hreflang="${l.htmlLang}"${code === c.code ? ' aria-current="page"' : ""}>${esc(l.name)}</a>`;
  }).join("");
  const nav = ["services","work","experience"].map((hash,i) => `<a href="#${hash}">${esc(c.nav[i])}</a>`).join("");
  return `<a class="skip" href="#main">${esc(c.skip)}</a>
<header><div class="wrap bar">
  <a class="brand" href="${c.route}" aria-label="Nuts.bid">${brand}</a>
  ${policy ? "" : `<nav id="nav">${nav}</nav>`}
  <div class="controls">
    <details class="languages"><summary aria-label="${esc(c.languages)} · ${esc(c.name)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.4" ry="9.5"/><path d="M2.5 12h19"/></svg>${c.label}<span aria-hidden="true"></span></summary><div>${links}</div></details>
    <a class="btn dark" href="${policy ? c.route : "#contact"}">${esc(policy ? c.back : c.contact)} ${arrow}</a>
    ${policy ? "" : `<button class="hamburger" type="button" aria-label="${esc(c.menu)}" aria-controls="nav" aria-expanded="false"><i></i><i></i></button>`}
  </div>
</div></header>`;
}

function end(c, policy = false) {
  const ui = { locale:c.code, form:policy ? null : {submit:c.form.submit,sending:c.form.sending,success:c.form.success,error:c.form.error} };
  return `<footer>
  <div class="wrap foot">
    <a class="brand" href="${c.route}" aria-label="Nuts.bid">${brand}</a>
    <a href="${c.route}privacy/">${esc(c.privacyLink)}</a>
    <button type="button" data-settings>${esc(c.cookie.settings)}</button>
    ${policy ? "" : `<button type="button" data-squirrel-replay>${esc(c.replay)}</button>`}
    <small>© 2026 Nuts.bid</small>
  </div>
</footer>
<aside class="cookie" data-cookie hidden>
  <p>${esc(c.cookie.text)} <a href="${c.route}privacy/">${esc(c.privacyLink)}</a></p>
  <div><button type="button" data-consent="denied">${esc(c.cookie.decline)}</button><button type="button" data-consent="granted">${esc(c.cookie.accept)}</button></div>
</aside>
<script>window.__NUTS__=${json(ui)};</script><script src="/app.js?v=${assetVersion}" defer></script>
</body></html>`;
}

const action = (key,label) => `<a class="link" data-project="${key}" href="#contact">${esc(label)} ${arrow}</a>`;
function topic(t,i,c) {
  return `<details id="${t.id}" class="topic" name="mandates"${i===0?" open":""}>
    <summary><span class="num">${index(i)}</span><h3>${esc(t.title)}</h3><span class="toggle" aria-hidden="true"></span></summary>
    <div class="answer">
      <p>${esc(t.body)}</p>
      <div><h4 class="micro">${esc(c.outcome)}</h4><p>${esc(t.result)}</p></div>
      <div class="actions">${t.actions.map(([key,label]) => action(key,label)).join("")}</div>
    </div>
  </details>`;
}

function contact(c) {
  const f = c.form;
  const field = (key,attrs,optional=false) => `<label><span>${esc(f[key])}${optional ? ` <small>(${esc(f.optional)})</small>` : ""}</span><input name="${key}" ${attrs}${optional?"":" required"}></label>`;
  return `<section class="contact" id="contact">
    <div class="wrap split">
      <div><p class="micro flag">${esc(c.contact)}</p><h2>${esc(c.contactTitle)}</h2>
        <p>${esc(c.contactText)}</p>
        <a class="email" href="mailto:hello@nuts.bid" data-event="email_click">hello@nuts.bid ${arrow}</a>
      </div>
      <form method="post" action="/api/contact" data-contact-form>
        <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="honeypot">
        <input type="hidden" name="locale" value="${c.code}"><input type="hidden" name="loadedAt" value="">
        <label><span>${esc(f.project)}</span><select name="project" required>
          <option value="">${esc(f.select)}</option>${f.projects.map((label,i) => `<option value="${projects[i]}" data-hint="${esc(f.hints[i])}">${esc(label)}</option>`).join("")}
        </select></label>
        <div class="row">${field("name",'autocomplete="name" minlength="2" maxlength="100"')}${field("email",'type="email" autocomplete="email" maxlength="160"')}</div>
        ${field("company",'autocomplete="organization" maxlength="160"',true)}
        <label><span>${esc(f.details)} <small>(${esc(f.min)})</small></span><textarea name="details" rows="4" required minlength="20" maxlength="3000" data-min-message="${esc(f.min)}" aria-describedby="notice"></textarea></label>
        <p id="notice">${esc(c.warning)}</p>
        <div class="row">${field("budget",'maxlength="100"',true)}${field("timeline",'maxlength="120"',true)}</div>
        <label class="consent"><input type="checkbox" name="consent" required><span>${esc(f.consent)} <a href="${c.route}privacy/">${esc(c.privacyLink)}</a></span></label>
        <button type="submit" class="btn hot">${esc(f.submit)} ${arrow}</button>
        <p class="status" data-form-status role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`;
}

// A small, non-blocking visitor on the first visit, replayable from the footer.
const squirrel = `<div class="squirrel" data-squirrel-stage hidden aria-hidden="true">
<svg viewBox="0 0 28 20" width="70" height="50" shape-rendering="crispEdges">
<path fill="currentColor" d="M2 3h2V1h7v2h2v5h-2v2H9V6H6v3h2v2h5v-1h3V8h2V3h2V1h2v3h2v2h2v2h2v2h-4v2h-3v2h3v2h-4v2h2v2h-6v-3h-2v2H9v-2h2v-2H7v-2H4v-2H2V9H1V5h1z"/>
<path d="M22 6h2v2h-2z" fill="white"/></svg></div>`;

export function renderPage(c,gaId="") {
  const compact = c.code === "zh" || c.code === "ja";
  const headline = c.headline.map(esc).join(compact ? "<br>" : " <br>");
  return `${head(c,gaId,false)}
<body>${header(c)}
<main id="main">
  <section class="wrap hero">
    <div class="pitch">
      <p class="micro flag">${esc(c.category)}</p>
      <h1>${headline}<span class="dot">${compact ? "。" : "."}</span></h1>
      <p class="intro">${esc(c.intro)}</p>
      <div class="actions"><a class="btn hot" href="#contact">${esc(c.contact)} ${arrow}</a><a class="example-link" href="#work">${esc(c.explore)} <span aria-hidden="true">↓</span></a></div>
    </div>
    <div class="product">
      <img src="/brand/cartridge-v1.webp" alt="Nuts.bid" width="1060" height="1060" fetchpriority="high">
    </div>
  </section>
  <div class="wrap shortcut">${c.topics.map((t,i)=>`<a href="#${t.id}" data-topic="${t.id}"><span class="num">${index(i)}</span>${esc(t.label)}<span aria-hidden="true">↘</span></a>`).join("")}</div>
  <section class="wrap section" id="services" data-track-section="services">
    <p class="micro flag">${esc(c.nav[0])}</p><h2>${esc(c.services)}</h2>
    <div class="topics">${c.topics.map((t,i)=>topic(t,i,c)).join("")}</div>
  </section>
  <section id="work" class="case" data-track-section="portfolio">
    <div class="wrap split">
      <div><p class="micro flag">${esc(c.example)}</p>
        <h2>${esc(c.question[0])} <em>${esc(c.question[1])}</em></h2><p>${esc(c.story)}</p>
      </div>
      <div class="paths">${c.paths.map(([title,body],i)=>`<article><span class="num">${index(i)}</span><div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></article>`).join("")}
        <div class="actions">${c.topics.find(t=>t.id==="code").actions.map(([key,label])=>action(key,label)).join("")}</div>
      </div>
    </div>
  </section>
  <section class="wrap section" id="process">
    <p class="micro flag">${esc(c.process)}</p><h2>${esc(c.processTitle)}</h2>
    <ol class="steps">${c.steps.map(([title,body],i)=>`<li><span class="num">${index(i)}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`).join("")}</ol>
  </section>
  <section class="wrap split about" id="experience">
    <div id="why"><p class="micro flag">Nuts.bid</p><h2>${esc(c.mission)}</h2></div>
    <div><p class="micro">${esc(c.about)}</p><h3>${esc(c.founder)}</h3><p>${esc(c.bio)}</p>
    <a class="link" href="${social}" rel="noopener noreferrer" target="_blank" data-event="linkedin_click">LinkedIn ${arrow}</a></div>
  </section>
  ${contact(c)}
</main>
${squirrel}
${end(c)}`;
}

export function renderPrivacy(c,gaId="") {
  const p=c.privacy;
  return `${head(c,gaId,true)}
<body class="policy">${header(c,true)}
<main class="wrap section" id="main">
  <p class="micro flag">${esc(p.updated)}</p><h1>${esc(p.title)}</h1><p>${esc(p.intro)}</p>
  ${p.sections.map(([title,body]) => `<section><h2>${esc(title)}</h2><p>${esc(body)}</p></section>`).join("")}
  <a class="link" href="${c.route}">← ${esc(c.back)}</a>
</main>${end(c,true)}`;
}
