const P = window.PROFILE || {};
const SITE = P.name || "게임 기획 포트폴리오";
const DOCS = GAMES.filter(g => g.docUrl);
const byId = id => GAMES.find(g => g.id === id);
const $ = id => document.getElementById(id);
const li = a => a.map(x => `<li>${x}</li>`).join("");
const vars = g => `--c:${g.c};--k:${g.k};--a:${g.a};--p:${g.p || "50%"}`;
const hasKo = s => /[가-힣]/.test(s);
const links = g => [
  g.playUrl ? `<a class="btn" href="${g.playUrl}" target="_blank" rel="noopener">웹에서 플레이</a>` : "",
  g.videoUrl ? `<a class="btn" href="${g.videoUrl}" target="_blank" rel="noopener">플레이 영상</a>` : "",
  g.repo ? `<a class="btn" href="${g.repo}" target="_blank" rel="noopener">GitHub</a>` : ""
].join("");
const contactRows = () => [
  P.email ? ["이메일", `<a href="mailto:${P.email}">${P.email}</a>`] : null,
  P.github ? ["GitHub", `<a href="${P.github}" target="_blank" rel="noopener">${P.github.replace("https://", "")}</a>`] : null,
  P.resume ? ["이력서", `<a href="${P.resume}" target="_blank" rel="noopener">이력서 보기</a>`] : null
].filter(Boolean);
document.querySelectorAll(".site-name").forEach(e => e.textContent = SITE);
if ($("contact-list")) $("contact-list").innerHTML = contactRows().map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("");

// 큰 그림: 사진을 먼저 보여주고, 넓은 화면이면 잠시 뒤 짧은 플레이 장면을 소리 없이 돌린다
const canLoop = () => innerWidth > 820 && !matchMedia("(prefers-reduced-motion:reduce)").matches && !(navigator.connection && navigator.connection.saveData);
let loopTimer;
function showArt(box, g) {
  let img = box.querySelector(`img[data-g="${g.id}"]`);
  if (!img) { img = new Image(); img.alt = ""; img.dataset.g = g.id; img.src = g.cover; img.style.objectPosition = (g.p || "50%") + " 50%"; box.prepend(img); img.offsetWidth; }
  box.querySelectorAll("img").forEach(i => i.classList.toggle("on", i === img));
  clearTimeout(loopTimer);
  const old = box.querySelector("video"); if (old) { old.classList.remove("on"); old.pause(); setTimeout(() => old.remove(), 500); }
  if (!g.loop || !canLoop()) return;
  loopTimer = setTimeout(() => {
    const v = document.createElement("video");
    v.muted = v.loop = v.playsInline = true; v.src = g.loop; v.style.objectPosition = "60% 50%";
    v.addEventListener("playing", () => v.classList.add("on"), { once: true });
    box.append(v); v.play().catch(() => v.remove());
  }, 2200);
}

