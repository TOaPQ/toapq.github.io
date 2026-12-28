const P = window.PROFILE || {};
const SITE = P.name || "게임 기획 포트폴리오";
const DOCS = GAMES.filter(g => g.docUrl);
const byId = id => GAMES.find(g => g.id === id);
const $ = id => document.getElementById(id);
const li = a => a.map(x => `<li>${x}</li>`).join("");
const links = g => [[g.playUrl, "웹에서 플레이"], [g.videoUrl, "플레이 영상"], [g.repo, "GitHub"]].filter(x => x[0]).map(([u, t]) => `<a class="link" href="${u}" target="_blank" rel="noopener">${t}</a>`).join("");
const contactRows = () => [
  P.email ? ["이메일", `<a href="mailto:${P.email}">${P.email}</a>`] : null,
  P.github ? ["GitHub", `<a href="${P.github}" target="_blank" rel="noopener">${P.github.replace("https://", "")}</a>`] : null,
  P.resume ? ["이력서", `<a href="${P.resume}" target="_blank" rel="noopener">이력서 보기</a>`] : null
].filter(Boolean);
document.querySelectorAll(".site-name").forEach(e => e.textContent = SITE);
$("contact-list").innerHTML = contactRows().map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("");
