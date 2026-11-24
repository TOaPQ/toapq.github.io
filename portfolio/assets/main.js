const pad = n => String(n).padStart(2, "0");
const meta = g => [g.genre, g.role, g.year].filter(Boolean).join(" / ");
const caseBtn = g => `<a class="btn${g.playUrl ? "" : " play"}" href="case.html?id=${g.id}">기획서와 보완 기획서</a>`;

document.querySelectorAll(".site-name").forEach(e => e.textContent = SITE);
document.getElementById("hero-h").textContent = P.role || "게임 기획";
document.getElementById("hero-p").textContent = P.line || "";

const main = GAMES.filter(g => g.tier === "main");
document.getElementById("main-list").innerHTML = main.map((g, i) => {
  const text = `<p class="text">${g.intro}</p>`;
  const head = `<span class="no">${pad(i + 1)}</span><h3>${g.title}</h3><p class="kind">${g.sub}</p><p class="mono meta">${meta(g)}</p>`;
  const shot = g.video
    ? `<video class="media" controls preload="none" playsinline poster="${g.image}" src="${g.video}"></video>`
    : g.image ? `<img class="media" src="${g.image}" alt="${g.title} 화면">` : "";
  const acts = `<div class="actions">${caseBtn(g)}${links(g)}</div>`;
  if (!shot) return `<article class="proj noshot"><div class="body"><div>${head}</div></div><div class="body">${text}<p class="fix"><b>보완</b>${g.summary.revise}</p>${acts}</div></article>`;
  return `<article class="proj first">${shot}<div class="body"><div>${head}</div><div>${text}<p class="fix"><b>보완</b>${g.summary.revise}</p>${acts}</div></div></article>`;
}).join("");

document.getElementById("index-list").innerHTML = GAMES.filter(g => g.tier === "index").map((g, i) => `
  <div class="row">
    <span class="mono">${pad(main.length + i + 1)}</span>
    <span class="t">${g.title}</span>
    <span class="s">${g.sub}</span>
    <span class="mono y">${g.year || ""}</span>
    <span class="go">${g.repo ? `<a href="${g.repo}" target="_blank" rel="noopener">GitHub →</a>` : ""}</span>
  </div>`).join("");

document.getElementById("count").textContent = GAMES.length;
document.getElementById("count-doc").textContent = DOCS.length;
document.getElementById("count-rev").textContent = GAMES.filter(g => g.revUrl).length;

const rows = contactRows();
document.getElementById("contact-list").innerHTML = rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("");
