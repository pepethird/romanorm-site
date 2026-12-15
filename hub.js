// Две двери: первая открывается и уводит к игре, вторая закрыта.
const d1 = document.getElementById("d1"), d2 = document.getElementById("d2"), note = document.getElementById("note");
const open = new Audio("snd/open.mp3"), knock = new Audio("snd/knock1.mp3");
open.volume = .7; knock.volume = .6; open.preload = knock.preload = "auto";
const snd = a => { a.currentTime = 0; a.play().catch(() => {}); };
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
let going = false;
d1.addEventListener("click", e => {
  if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  if (going) return;
  going = true; snd(open);
  const hole = d1.querySelector(".hall"), b = hole.getBoundingClientRect();
  // точка влёта: темнота под капюшоном
  const hx = b.left + b.width * .47, hy = b.top + b.height * .415, st = document.getElementById("stage"), s = st.getBoundingClientRect();
  st.style.transformOrigin = `${hx - s.left}px ${hy - s.top}px`;
  st.style.setProperty("--dx", `${innerWidth / 2 - hx}px`); st.style.setProperty("--dy", `${innerHeight / 2 - hy}px`);
  document.body.classList.add("open");
  setTimeout(() => document.body.classList.add("enter"), 1000);
  setTimeout(() => { location.href = d1.href; }, 2250);
});
// вернулись кнопкой «назад»: дверь снова закрыта
addEventListener("pageshow", () => { going = false; document.body.classList.remove("open", "enter"); });
d2.addEventListener("click", () => {
  snd(knock); d2.classList.remove("shake"); void d2.offsetWidth; d2.classList.add("shake");
  note.textContent = T("shut"); note.dataset.t = "shut";
});
