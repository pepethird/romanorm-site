// Три комнаты: a — до, b — после (кадры игры, одна камера). hit — где изменилось, в точках кадра 1920×1080.
const ROUNDS = [
  { sec: 20, hit: [[1290, 415, 1515, 600]], ring: [1403, 478, 230, 130] },
  { sec: 25, hit: [[905, 265, 1135, 400]], ring: [1024, 332, 232, 136] },
  { sec: 30, hit: [[915, 470, 1170, 720], [1235, 545, 1505, 745]], ring: [1042, 592, 262, 256] }
];
const $ = id => document.getElementById(id);
const say = $("say"), room = $("room"), pic = $("pic"), dark = $("dark"), mark = $("mark"), go = $("go"), hint = $("hint"), time = $("time");
const knock = new Audio("../snd/knock1.mp3"), ok = new Audio("../snd/found.mp3");
knock.preload = ok.preload = "auto"; knock.volume = .8; ok.volume = .6;
let n = 0, state = "look", left = 0, timer = 0, noT = 0;
const play = a => { a.currentTime = 0; a.play().catch(() => {}); };
let sayK = "look1", goK = "away";
const tell = (k, him) => { sayK = k; say.textContent = T(k); say.classList.toggle("him", !!him); };
const label = k => { goK = k; go.textContent = T(k); };
const relang = () => { say.textContent = T(sayK); go.textContent = T(goK); hint.textContent = T("hint"); };
document.addEventListener("lang", relang); relang();
const wait = ms => new Promise(r => setTimeout(r, ms));
const load = src => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
function put(x, y, w, h, no) {
  mark.className = no ? "mark no" : "mark";
  mark.style.cssText = `left:${x / 19.2}%;top:${y / 10.8}%;` + (no ? "" : `width:${w / 19.2}%;height:${h / 10.8}%`);
  mark.hidden = false;
}
function clock() { time.textContent = "0:" + String(Math.max(0, Math.ceil(left))).padStart(2, "0"); }
async function start() {
  state = "dark"; go.hidden = true; mark.hidden = true;
  tell("knock");
  dark.classList.add("on"); play(knock);
  await Promise.all([wait(1900), load(`../img/r${n + 1}b.webp`)]);
  pic.src = `../img/r${n + 1}b.webp`;
  dark.classList.remove("on");
  tell("find");
  state = "find"; room.classList.add("find"); hint.hidden = false; time.hidden = false;
  left = ROUNDS[n].sec; clock();
  let t0 = performance.now();
  timer = setInterval(() => {
    const t = performance.now(); left -= (t - t0) / 1000; t0 = t; clock();
    if (left <= 0) end(false);
  }, 200);
}
function end(won) {
  clearInterval(timer); clearTimeout(noT); state = won ? "won" : "lost";
  room.classList.remove("find"); hint.hidden = true; time.hidden = true;
  put(...ROUNDS[n].ring);
  if (won) { play(ok); tell("won" + (n + 1), n < 2); }
  else tell("lost");
  label(!won ? "again" : n < 2 ? "next" : "replay");
  go.hidden = false;
}
async function look() {
  mark.hidden = true;
  await load(`../img/r${n + 1}a.webp`);
  pic.src = `../img/r${n + 1}a.webp`;
  state = "look"; label("away");
  tell("look" + (n + 1));
}
go.addEventListener("click", () => {
  if (state === "look") return start();
  if (state === "won") n = (n + 1) % 3;
  if (state === "won" || state === "lost") look();
});
hint.addEventListener("click", () => end(false));
room.addEventListener("click", e => {
  if (state !== "find") return;
  const b = room.getBoundingClientRect(), k = 1920 / b.width;
  const x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k;
  const pad = 14 * k; // запас под палец
  if (ROUNDS[n].hit.some(h => x > h[0] - pad && x < h[2] + pad && y > h[1] - pad && y < h[3] + pad)) return end(true);
  left -= 2; put(x, y, 0, 0, true); tell("no");
  clearTimeout(noT); noT = setTimeout(() => { mark.hidden = true; }, 700);
});
