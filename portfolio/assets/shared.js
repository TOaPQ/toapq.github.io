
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
  <div class="item a1"><h3>목표</h3><p>${S.goal}</p></div>
  <div class="item a2"><h3>핵심 재미</h3><p>${S.fun}</p></div>
  <div class="item b"><h3>게임 흐름</h3><ol>${li(S.flow)}</ol></div>
  <div class="item c"><h3>주요 규칙</h3><ul>${li(S.rules)}</ul></div>
  ${S.revise ? `<div class="item a3"><h3>고친 내용</h3><p>${S.revise}</p></div>` : ""}`;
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
  document.getElementById("doc-frame").src = b.dataset.src;
});
// 문서 길이에 맞춰 칸 높이를 늘리고, 보고 있는 문서에 맞춰 탭 표시를 바꾼다
function fitDoc() {
  const f = document.getElementById("doc-frame");
  if (!f) return;
  let first = true;
  f.addEventListener("load", () => {
    let d; try { d = f.contentDocument; } catch (e) { return; }
    if (!d || !d.body) return;
    const src = f.contentWindow.location.pathname.split("/").pop();
    document.querySelectorAll(".doctabs button").forEach(x => {
      const on = x.dataset.src.split("/").pop() === src;
      x.classList.toggle("on", on);
      if (on) document.getElementById("doc-open").href = x.dataset.src;
    });
    const fit = () => { f.style.height = Math.ceil(d.body.getBoundingClientRect().height) + "px"; };
    fit(); new ResizeObserver(fit).observe(d.body);
    const w = document.getElementById("paper-wrap");
    if (!first && w.getBoundingClientRect().top < 0) w.scrollIntoView({ behavior: "instant" });
    first = false;
  });
}
const contactRows = () => [
  P.email ? ["이메일", `<a href="mailto:${P.email}">${P.email}</a>`] : null,
  P.github ? ["GitHub", `<a href="${P.github}" target="_blank" rel="noopener">${P.github.replace("https://", "")}</a>`] : null,
  P.resume ? ["이력서", `<a href="${P.resume}" target="_blank" rel="noopener">이력서 보기</a>`] : null
].filter(Boolean);
const galleryHtml = g => g.shots && g.shots.length
  ? `<div class="gallery" style="--n:${g.shots.length}">${g.shots.map(s => `<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${g.title} 장면" loading="lazy"></a>`).join("")}</div>` : "";
