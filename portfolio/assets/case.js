const id = new URLSearchParams(location.search).get("id") || DOCS[0].id;
const i = Math.max(0, DOCS.findIndex(g => g.id === id));
const g = DOCS[i];
document.title = `${g.title} 기획서`;
document.querySelectorAll(".site-name").forEach(e => e.textContent = SITE);

document.getElementById("head").innerHTML = `
  <a class="back" href="index.html#projects">← 프로젝트 목록</a>
  <h1>${g.title}</h1>
  <p class="kind">${g.sub}</p>
  <div class="spec">${spec(g).map(x => `<div><span class="mono">${x[0]}</span>${x[1]}</div>`).join("")}</div>
  <div class="actions">${links(g)}</div>`;

document.getElementById("media").innerHTML = g.video
  ? `<video class="media" controls preload="none" playsinline poster="${g.image}" src="${g.video}"></video>`
  : g.image ? `<img class="media" src="${g.image}" alt="${g.title} 화면">` : "";
document.getElementById("media").innerHTML += galleryHtml(g);

document.getElementById("one").innerHTML = `<div class="col-title"><h2>요약</h2></div><div class="sum">${oneHtml(g.summary)}</div>`;
document.getElementById("paper-wrap").innerHTML = `<div class="col-title"><h2>기획서</h2></div>${paperHtml(g)}`;
fitDoc();

const prev = DOCS[(i - 1 + DOCS.length) % DOCS.length], next = DOCS[(i + 1) % DOCS.length];
document.getElementById("pager").innerHTML =
  `<a href="case.html?id=${prev.id}"><small>이전</small>${prev.title}</a><a href="case.html?id=${next.id}"><small>다음</small>${next.title}</a>`;
