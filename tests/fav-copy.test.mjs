// PATRUZECI — „Copiază lista” pentru favorite: apare doar cu favorite, copiază titlurile, 8 limbi, favorite corupte în localStorage.
// Rulare: PW_ROOT=<dir cu playwright> node tests/fav-copy.test.mjs
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url"; import {createRequire} from "node:module";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log("  ok   " + n); } else { bad++; console.log("  FAIL " + n + (x !== undefined ? " -> " + JSON.stringify(x) : "")); } };
const html = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
for (const k of ["favcopy", "favcopied", "favcopyerr"]) check("cheia " + k + " în 8 limbi", (html.match(new RegExp('"' + k + '": "', "g")) || []).length === 8);
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({viewport: {width: 1100, height: 800}, serviceWorkers: "block", permissions: ["clipboard-read", "clipboard-write"], locale: "en-US"});
await ctx.route(/^https?:/, r => r.abort());
await ctx.addInitScript(() => { if (!sessionStorage.__seeded) { sessionStorage.__seeded = 1; localStorage.setItem("patruzeci-fav", '{"x":1}'); } });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto("file://" + path.join(DIR, "index.html")); await p.waitForTimeout(900);
check("favorite corupte (obiect) → butonul ascuns, fără erori", await p.evaluate(() => document.getElementById("favcopy").hidden) === true && errs.length === 0, errs);
await p.evaluate(() => { document.querySelector(".fav").click(); document.querySelectorAll(".fav")[1].click(); });
check("după 2 favorite butonul apare", await p.evaluate(() => !document.getElementById("favcopy").hidden));
await p.click("#favcopy"); await p.waitForTimeout(300);
const clip = await p.evaluate(() => navigator.clipboard.readText());
check("clipboard: antet + 2 rânduri", /^PATRUZECI\n• .+\n• .+$/.test(clip), clip);
check("etichetă de confirmare (EN)", /copied/i.test(await p.textContent("#favcopy")), await p.textContent("#favcopy"));
await p.evaluate(() => { document.querySelectorAll(".fav").forEach(x => { if (x.textContent === "★") x.click(); }); });
check("fără favorite butonul dispare", await p.evaluate(() => document.getElementById("favcopy").hidden));
check("fără erori JS", errs.length === 0, errs);
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
