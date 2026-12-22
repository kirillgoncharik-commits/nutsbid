import {access,readFile} from "node:fs/promises";
import {execFileSync} from "node:child_process";
import {join, dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {localeOrder,locales,projects} from "./content.mjs";
import assert from "node:assert/strict";
import {onRequestPost} from "../functions/api/contact.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root,"dist");
execFileSync(process.execPath,[join(root,"src/build.mjs")],{stdio:"inherit"});
execFileSync(process.execPath,["--check",join(dist,"app.js")]);
const sitemap = await readFile(join(dist, "sitemap.xml"),"utf8");

for (const code of localeOrder) {
  const c=locales[code];
  assert.equal(c.form.projects.length,projects.length);
  assert.equal(sitemap.includes("https://nuts.bid"+c.route+"</loc>"),c.indexable);
  for (const suffix of ["","privacy/"]) {
    const route=c.route+suffix;
    const html=await readFile(join(dist,route,"index.html"),"utf8");
    const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,route+" duplicate ID");
    for(const m of html.matchAll(/ href="#([^"]+)"/g)) assert(ids.includes(m[1]),route+" missing #"+m[1]);
    for(const marker of [`lang="${c.htmlLang}"`,`rel="canonical" href="https://nuts.bid${route}"`, "hreflang=", "data-cookie","hello@nuts.bid","data-settings", "og:image"]) {
      assert(html.includes(marker),route+" missing "+marker);
    }
    assert.equal(html.match(/data-locale-link/g)?.length,localeOrder.length);
    for (const l of Object.values(locales)) {
      assert(html.includes(`hreflang="${l.htmlLang}" href="https://nuts.bid${l.route}${suffix}"`),route+" missing alternate "+l.code);
      assert(html.includes(`href="${l.route}${suffix}" data-locale-link`) && html.includes(l.name),route+" switch missing "+l.code);
    }
    assert(!/href="\/(cu|la|nut|elf|sq)\//.test(html),route+" legacy language link");
    assert.equal(html.match(/<h1[ >]/g)?.length,1);
    assert(!/undefined|Get a Bid|Spine animation|Game Art &amp; Animation|Under €5k/i.test(html),route+" stale copy");
    assert.equal(html.includes('content="noindex,follow"'),!c.indexable);
    JSON.parse(html.match(/application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert(!/nuts-games-logo|Nuts Games|href="\/games\/"/i.test(html),route+" legacy agency footer");
    if(!suffix) {
      assert.equal(c.form.hints.length,projects.length,route+" missing project examples");
      assert.equal(new Set(c.form.hints).size,projects.length,route+" repeated example");
      assert.equal(html.match(/data-hint="[^"]+"/g)?.length,projects.length);
      assert(!html.includes("data-hint=\"\""));
      assert.equal(c.paths.length,3);
      assert.equal(c.steps.length,3);
      for(const marker of ["data-contact-form","data-squirrel-stage","cartridge-v1.webp",'name="consent"']) assert(html.includes(marker),route+" missing "+marker);
      for (const key of projects) {
        assert(html.includes(`data-project="${key}"`) && html.includes(`<option value="${key}"`),route+" missing route "+key);
      }
      for(const field of ["name","company","email","budget","timeline","details","loadedAt","website","locale"]) assert(html.includes(`name="${field}"`));
    }
  }
}
for (const asset of ["brand/cartridge-v1.webp","brand/acorn.svg","styles.css","app.js","sitemap.xml","robots.txt","_headers","_redirects"]) await access(join(dist,asset));
for (const path of ["/games/","/games/cinder-shift/"]) assert(sitemap.includes("https://nuts.bid"+path+"</loc>"));

const catalog=await readFile(join(dist,"games/index.html"),"utf8");
assert(catalog.includes('href="./cinder-shift/"') && catalog.includes('/brand/acorn.svg'));
assert(!/nuts-games-logo|Nuts Games/i.test(catalog));
await access(join(dist,"games/cinder-shift/assets/arrival/disembark.png"));
// Exercise the Pages Function with an in-memory mailer. No message leaves this process.
const accepted=[];
const submit = fields => onRequestPost({
  request:new Request("https://nuts.bid/api/contact", {method:"POST",headers:{origin:"https://nuts.bid","content-type":"application/json"},
    body:JSON.stringify({name:"Example",email:"test@example.invalid",consent:"on",details:"Studio partnership for an example production",loadedAt:Date.now()-5000,locale:"en",...fields})}),
  env:{MAILER:{fetch:async (_url,options)=>{accepted.push(JSON.parse(options.body));return Response.json({ok:true});}}}
});
for (const project of projects) {
  assert.equal((await submit({project})).status,200);
  assert(accepted.at(-1).subject.includes(project));
}
assert.equal((await submit({project:"studio",consent:false})).status,400);
assert.equal((await submit({project:"source",details:"short"})).status,422);
await submit({project:"source",website:"spam"});
assert.equal(accepted.length,projects.length);
console.log(`Checked ${localeOrder.length*2} pages, all language pairs, 5 project routes, delivery to a test double, consent and spam handling.`);
