const id = new URLSearchParams(location.search).get("id") || DOCS[0].id;
const at0 = Math.max(0, DOCS.findIndex(g => g.id === id)), g = DOCS[at0];
document.title = `${g.title} 기획서`;
document.documentElement.style.cssText = vars(g);
showArt($("art"), g);

$("head").innerHTML = `
  <h1${hasKo(g.title) ? ' class="ko"' : ""}>${g.title}</h1>
  <p class="sub">${g.sub}</p>
  <p class="goal">${g.intro}</p>
  <div class="btns"><a class="btn main" href="#read">기획서 읽기</a>${g.revUrl ? `<a class="btn" href="#rev">보완 기획서</a>` : ""}${links(g)}</div>`;
$("bar").innerHTML = [["장르", g.genre], ["제작", g.team], ...g.facts.filter(f => f[0] !== "제작"), ["기간", g.year], ["엔진", "Unity"]].map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("");

const S = g.summary;
$("over").innerHTML = `<div class="over">
  <div>${g.video ? `<video class="media" controls preload="none" playsinline poster="${g.image}" src="${g.video}"></video>` : `<img class="media" src="${g.image}" alt="${g.title} 화면">`}
    ${g.shots && g.shots.length ? `<div class="gallery" style="--n:${g.shots.length}">${g.shots.map((s, n) => `<button type="button" aria-label="${g.title} 장면 ${n + 1} 크게 보기"><img src="${s}" alt="${g.title} 장면" loading="lazy"></button>`).join("")}</div>` : ""}</div>
  <div><h2>${g.team === "1인 제작" ? "맡은 일 (1인 제작)" : `맡은 일 (${g.team})`}</h2>
    <dl class="duty">${g.my.map(m => `<div>${g.my.length > 1 || g.team !== "1인 제작" ? `<dt>${m[0]}</dt>` : ""}<dd>${m[1].split(", ").map(x => `<span>${x}</span>`).join("")}</dd></div>`).join("")}</dl>
    <h2>주요 규칙</h2><ul class="rules">${li(S.rules)}</ul></div></div>`;
$("flow").innerHTML = `<h2>게임 흐름</h2><ol>${li(S.flow)}</ol>`;
$("fix").innerHTML = `<div class="wrap"><div><h2>${g.fix.t}</h2><div class="ba"><span class="b">${g.fix.b}</span><span class="af">${g.fix.a}</span></div></div>
  <div><p>${g.fix.why}</p><div class="st"><button type="button" data-doc="rev">보완 기획서에서 보기</button><span>${g.fix.s}</span></div></div></div>`;

// ── 기획서: 문서를 불러와서 목차와 함께 보여준다. 주소 끝: #read, #s3 = 기획서 / #rev, #rev-s1 = 보완 기획서
const tabs = $("tabs").firstElementChild, read = $("read");
tabs.innerHTML = `<button type="button" role="tab" data-doc="doc">기획서</button>${g.revUrl ? `<button type="button" role="tab" data-doc="rev">보완 기획서</button>` : ""}<a id="doc-open" target="_blank" rel="noopener">새 창으로 열기</a>`;
let cur = "";
async function openDoc(which, at, jump) {
  const url = which === "rev" ? g.revUrl : g.docUrl;
  if (cur !== which) {
    cur = which;
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.doc === which));
    $("doc-open").href = url;
    try {
      const r = await fetch(url + "?v=20261228a"); if (!r.ok) throw 0;
      const d = new DOMParser().parseFromString(await r.text(), "text/html"), doc = d.querySelector(".doc"), toc = d.querySelector(".toc");
      if (!doc) throw 0;
      doc.querySelectorAll("img").forEach(i => i.setAttribute("src", i.getAttribute("src").replace("../", "")));
      if (which === "doc") doc.querySelector(".doc-top")?.remove();
      toc.querySelectorAll("a").forEach(a => a.setAttribute("href", "#" + (which === "rev" ? "rev-" : "") + a.getAttribute("href").slice(1)));
      read.replaceChildren(toc, doc);
      spy(read);
    } catch (e) { read.innerHTML = `<iframe src="${url}" title="${g.title} 기획서"></iframe>`; heads = []; }
  }
  if (jump) go(at);
}
function go(at) {
  const t = at && read.querySelector(`[id="${CSS.escape(at)}"]`);
  const y = t ? t.getBoundingClientRect().top - parseFloat(getComputedStyle(t).scrollMarginTop) : $("tabs").nextElementSibling.getBoundingClientRect().top - 58;
  scrollTo({ top: scrollY + y, behavior: "instant" });
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === "rev" || h.startsWith("rev-")) return openDoc("rev", h.slice(4), true);
  if (h === "read" || /^[sx]\d/.test(h)) return openDoc("doc", h === "read" ? "" : h, true);
  return openDoc("doc", "", false);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-doc]");
  if (b) { const h = b.dataset.doc === "rev" ? "#rev" : "#read"; history.pushState(null, "", h); return route(); }
  const a = e.target.closest("a"); if (!a) return;
  // 문서 안 링크(다른 기획서)는 이 화면에서 연다
  const m = a.closest(".doc") && /^([a-z]+)(-rev)?\.html(?:#(.+))?$/.exec(a.getAttribute("href") || "");
  if (m) { e.preventDefault(); const h = m[2] ? "#rev" + (m[3] ? "-" + m[3] : "") : "#" + (m[3] || "read"); if (m[1] === g.id) { history.pushState(null, "", h); route(); } else location.href = `case.html?id=${m[1]}${h}`; return; }
  const h = a.getAttribute("href") || "";
  if (/^#(read|rev|s\d|x\d|rev-)/.test(h)) { e.preventDefault(); history.pushState(null, "", h); route(); }
});
addEventListener("popstate", () => route());
route();
zoomer(t => t.closest(".gallery") ? [...t.closest(".gallery").querySelectorAll("img")] : [...read.querySelectorAll(".doc figure img")]);

const pv = DOCS[(at0 - 1 + DOCS.length) % DOCS.length], nx = DOCS[(at0 + 1) % DOCS.length];
$("pager").innerHTML = [["이전 게임", pv], ["다음 게임", nx]].map(([t, x]) => `<a style="${vars(x)}" href="case.html?id=${x.id}"><img src="${x.cover}" alt="" loading="lazy"><small>${t}</small><b>${x.title}</b></a>`).join("");
