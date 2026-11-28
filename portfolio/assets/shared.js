
const P = window.PROFILE || {};
const SITE = P.name || "게임 기획 포트폴리오";
const DOCS = GAMES.filter(g => g.docUrl);
const li = a => a.map(x => `<li>${x}</li>`).join("");
const links = g => [
  g.playUrl ? `<a class="btn play" href="${g.playUrl}" target="_blank" rel="noopener">웹에서 플레이</a>` : "",
  g.videoUrl ? `<a class="btn" href="${g.videoUrl}" target="_blank" rel="noopener">플레이 영상</a>` : "",
  g.repo ? `<a class="btn" href="${g.repo}" target="_blank" rel="noopener">GitHub</a>` : ""
].join("");
const spec = g => [["장르", g.genre], ["역할", g.role], ["기간", g.year], ["도구", "Unity"]].filter(x => x[1]);
const oneHtml = S => `
  <div class="item"><h3>목표</h3><p>${S.goal}</p></div>
  <div class="item"><h3>핵심 재미</h3><p>${S.fun}</p></div>
  <div class="item"><h3>플레이 흐름</h3><ol>${li(S.flow)}</ol></div>
  <div class="item"><h3>그래서 정한 규칙</h3><ul>${li(S.rules)}</ul></div>
  ${S.revise ? `<div class="item"><h3>보완 기획서에서 고친 것</h3><p>${S.revise}</p></div>` : ""}`;
const paperHtml = g => `
  <div class="doctabs">
    <button class="on" data-src="${g.docUrl}">기획서</button>
    ${g.revUrl ? `<button data-src="${g.revUrl}">보완 기획서</button>` : ""}
    <a id="doc-open" href="${g.docUrl}" target="_blank" rel="noopener">새 창으로 열기</a>
  </div>
  <div class="paper"><iframe id="doc-frame" src="${g.docUrl}" title="${g.title} 기획서"></iframe></div>`;
document.addEventListener("click", e => {
  const b = e.target.closest(".doctabs button");
  if (!b) return;
  b.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  document.getElementById("doc-frame").src = b.dataset.src;
  document.getElementById("doc-open").href = b.dataset.src;
});
const contactRows = () => [
  P.email ? ["이메일", `<a href="mailto:${P.email}">${P.email}</a>`] : null,
  P.github ? ["GitHub", `<a href="${P.github}" target="_blank" rel="noopener">${P.github.replace("https://", "")}</a>`] : null,
  P.resume ? ["이력서", `<a href="${P.resume}" target="_blank" rel="noopener">이력서 보기</a>`] : null
].filter(Boolean);
const galleryHtml = g => g.shots && g.shots.length
  ? `<div class="gallery">${g.shots.map(s => `<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${g.title} 장면" loading="lazy"></a>`).join("")}</div>` : "";
