const id = new URLSearchParams(location.search).get("id") || DOCS[0].id;
const at0 = Math.max(0, DOCS.findIndex(g => g.id === id)), g = DOCS[at0];
document.title = `${g.title} 기획서`;

$("head").innerHTML = `<div>
    <h1>${g.title}</h1>
    <p class="kind">${g.sub}</p>
    <p class="text">${g.intro}</p>
    <div class="btns"><a class="btn" href="#read">기획서 읽기</a>${g.revUrl ? `<a class="link" href="#rev">보완 기획서</a>` : ""}${links(g)}</div>
  </div>
  ${g.video ? `<video class="media" controls preload="none" playsinline poster="${g.image}" src="${g.video}"></video>` : `<img class="media" src="${g.image}" alt="${g.title} 화면">`}`;
if (g.shots && g.shots.length) $("shots").innerHTML = `<div class="gallery" style="--n:${g.shots.length}">${g.shots.map((s, n) => `<button type="button" aria-label="${g.title} 장면 ${n + 1} 크게 보기"><img src="${s}" alt="${g.title} 장면" loading="lazy"></button>`).join("")}</div>`;

// 왼쪽은 항목 이름, 오른쪽은 내용
const facts = [["장르", g.genre], ["제작", g.team], ...g.facts.filter(f => f[0] !== "제작"), ["기간", g.year], ["엔진", "Unity"]];
const duty = g.my.length > 1 || g.team !== "1인 제작" ? `<dl class="duty">${g.my.map(m => `<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl>` : `<p>${g.my[0][1]}</p>`;
$("rows").innerHTML = [
  ["게임 정보", `<dl class="facts">${facts.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl>`],
  ["맡은 일", duty],
  ["주요 규칙", `<ul class="rules">${li(g.summary.rules)}</ul>`],
  ["고친 내용", `<p class="t">${g.fix.t}</p><p class="ba"><s>${g.fix.b}</s><i aria-label="에서">→</i>${g.fix.a}</p><p class="why">${g.fix.why}. ${g.fix.s}</p><button type="button" class="link" data-doc="rev">보완 기획서에서 보기</button>`]
].map(([h, b]) => `<section><h2>${h}</h2><div>${b}</div></section>`).join("");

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
      const r = await fetch(url + "?v=20261228b"); if (!r.ok) throw 0;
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
$("pager").innerHTML = [["이전 게임", pv], ["다음 게임", nx]].map(([t, x]) => `<a href="case.html?id=${x.id}"><small>${t}</small><b>${x.title}</b></a>`).join("");
