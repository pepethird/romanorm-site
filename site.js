// Язык, ссылки на соцсети. Тексты: lang_data.js (собирает tools/texts.py).
let LANG = "en";
const T = k => TEXT[LANG][k] ?? TEXT.en[k];
const ICON = { // пиксельные значки 12×12: буква = цвет
  youtube: ["............", ".rrrrrrrrrr.", "rrrrrrrrrrrr", "rrrrwrrrrrrr", "rrrrwwwrrrrr", "rrrrwwwwwrrr", "rrrrwwwwwrrr", "rrrrwwwrrrrr", "rrrrwrrrrrrr", "rrrrrrrrrrrr", ".rrrrrrrrrr.", "............"],
  tiktok: ["......cww...", "......cwww..", "......cwwwrr", "......cwwwww", "......cwwrww", "..cww.cwwr..", ".cwwww.wwr..", "cwwr..cwwr..", "cwwr..cwwr..", "cwwwwwwwwr..", ".cwwwwwwr...", "...rrrr....."],
  x: ["............", "www......ww.", ".www....ww..", "..www..ww...", "...wwwww....", "....www.....", "....wwww....", "...ww.www...", "..ww...www..", ".ww.....www.", "ww.......www", "............"],
  instagram: ["..vvvvvvvv..", ".vvvvvvvvvv.", "vv........oo", "vv......oooo", "pp..pppp..oo", "pp.pp..pp.pp", "pp.pp..pp.pp", "pp..pppp..pp", "oo........pp", "oo........pp", ".ooooopppppp", "..oooopppp.."],
  telegram: ["............", "..........bb", "........bbbb", "......bbbwbb", "....bbbwwbb.", "..bbbwwwbbb.", "bbbbwwwbbbb.", "..bbwwbbbb..", "....wbbbbb..", "....w.bbbb..", "....ww..bb..", "............"],
  boosty: ["......oo....", ".....ooo....", "....ooo.....", "...oooo.....", "..oooooooo..", "..ooooooo...", ".....oooo...", "....oooo....", "....ooo.....", "...ooo......", "...oo.......", "............"]
};
const HEX = { r: "#ff3b47", w: "#fff", c: "#25f4ee", b: "#39a9ea", o: "#ff7a3c", p: "#e1306c", v: "#8a3ab9" };
const icon = n => `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${ICON[n].map((r, y) => [...r].map((c, x) => HEX[c] ? `<path fill="${HEX[c]}" d="M${x} ${y}h1v1h-1z"/>` : "").join("")).join("")}</svg>`;
const LINK = {
  youtube: ["YouTube", "@romanoorm", "https://www.youtube.com/@romanoorm"],
  tiktok: ["TikTok", "@romanoorm", "https://www.tiktok.com/@romanoorm"],
  x: ["X", "@romanoorm", "https://x.com/romanoorm"],
  instagram: ["Instagram", "@romanorm.dev", "https://www.instagram.com/romanorm.dev/"],
  telegram: ["Telegram", "@romanoorm", "https://t.me/romanoorm"],
  boosty: ["Boosty", "romanorm", "https://boosty.to/romanorm"]
};
// Русским: Telegram и Boosty главные, X нет. Остальным Telegram и Boosty не показываем.
const links = () => LANG === "ru" ? ["telegram!", "boosty!", "youtube", "tiktok"] : ["youtube", "tiktok", "instagram", "x"];
function setLang(l, save) {
  LANG = TEXT[l] ? l : "en";
  document.documentElement.lang = LANG === "zh" ? "zh-Hans" : LANG;
  document.title = T(document.body.dataset.title);
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = T(e.dataset.t); });
  document.querySelectorAll("[data-social]").forEach(e => {
    e.className = "social two";
    e.innerHTML = links().map(k => { const n = k.replace("!", ""), [t, u, h] = LINK[n];
      return `<a class="${k === n ? "" : "big"}" href="${h}" target="_blank" rel="noopener">${icon(n)}<span lang="en"><b>${t}</b><i>${u}</i></span></a>`; }).join("");
  });
  pick.value = LANG;
  if (save) try { localStorage.lang = LANG; } catch {}
  document.dispatchEvent(new Event("lang"));
}
const pick = document.getElementById("lang");
for (const l in TEXT) pick.add(new Option(TEXT[l].name, l));
pick.onchange = () => { history.replaceState(null, "", location.pathname + location.hash); setLang(pick.value, true); };
let saved; try { saved = localStorage.lang; } catch {}
const asked = new URLSearchParams(location.search).get("lang");
setLang(asked || saved || navigator.languages.map(l => l.slice(0, 2).toLowerCase()).find(l => TEXT[l]), !!asked);
