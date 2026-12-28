$("hero-h").textContent = P.role || "게임 기획";
$("hero-p").textContent = P.line || "";
const caseUrl = (g, at) => `case.html?id=${g.id}${at ? "#" + at : ""}`;

// 첫 화면: 아래 그림을 고르면 위 내용이 바뀐다
const pick = $("pick"), strip = $("strip");
strip.innerHTML = DOCS.map(g => `<button type="button" data-id="${g.id}" aria-pressed="false"><img src="assets/media/pick-${g.id}.jpg" alt="" width="480" height="300"><span>${g.title}</span></button>`).join("");
function choose(id, user) {
  const g = byId(id); if (!g) return;
  pick.style.cssText = vars(g);
  strip.querySelectorAll("button").forEach(b => { const on = b.dataset.id === id; b.setAttribute("aria-pressed", on); if (on && user) strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); });
  $("now").innerHTML = `
    <h2${hasKo(g.title) ? ' class="ko"' : ""}>${g.title}</h2>
    <p class="sub">${g.sub}</p>
    <p class="goal">${g.summary.goal}</p>
    <dl class="facts"><div><dt>제작</dt><dd>${g.team}</dd></div>${g.facts.filter(f => f[0] !== "제작").map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("")}<div><dt>기간</dt><dd>${g.year}</dd></div></dl>
    <div class="btns"><a class="btn main" href="${caseUrl(g)}">게임과 기획서 보기</a><a class="btn" href="${caseUrl(g, "rev")}">보완 기획서</a></div>`;
  showArt($("art"), g);
}
strip.addEventListener("click", e => { const b = e.target.closest("button"); if (b) choose(b.dataset.id, true); });
strip.addEventListener("keydown", e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
  const bs = [...strip.children], b = bs[(bs.indexOf(document.activeElement) + d + bs.length) % bs.length];
  e.preventDefault(); b.focus({ preventScroll: true }); choose(b.dataset.id, true);
});
choose(DOCS[0].id);

$("main-list").innerHTML = DOCS.map(g => `<article class="proj" style="${vars(g)}">
  <a class="pic" href="${caseUrl(g)}" tabindex="-1" aria-hidden="true"><img src="assets/media/row-${g.id}.jpg" alt="" loading="lazy"></a>
  <div>
    <h3><a href="${caseUrl(g)}">${g.title}</a></h3>
    <p class="kind">${g.sub}, ${g.team}</p>
    <p class="text">${g.intro}</p>
    ${g.team === "1인 제작" ? `<p class="my"><b>맡은 일</b>${g.my[0][1]}</p>` : ""}
    <p class="go"><a href="${caseUrl(g, "read")}">기획서</a><a href="${caseUrl(g, "rev")}">보완 기획서</a>${g.videoUrl ? `<a href="${g.videoUrl}" target="_blank" rel="noopener">플레이 영상</a>` : ""}${g.repo ? `<a href="${g.repo}" target="_blank" rel="noopener">GitHub</a>` : ""}</p>
  </div>
  <div class="fix"><h4>${g.fix.t}</h4><div class="ba"><span class="b">${g.fix.b}</span><span class="af">${g.fix.a}</span></div><p>${g.fix.why}</p><small>${g.fix.s}</small></div>
</article>`).join("");

$("topic-list").innerHTML = TOPICS.map(([t, a]) => `<div><dt>${t}</dt><dd>${a.map(([id, at, s]) => { const g = byId(id); return `<a style="${vars(g)}" href="${caseUrl(g, at)}"><span>${g.title}</span>${s}</a>`; }).join("")}</dd></div>`).join("");
$("index-list").innerHTML = GAMES.filter(g => !g.docUrl).map(g => `<li><b>${g.title}</b><span>${g.sub}</span><span>${g.year || ""}</span></li>`).join("");
