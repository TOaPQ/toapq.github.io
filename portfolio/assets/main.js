$("hero-h").textContent = P.role || "게임 기획";
$("hero-p").textContent = P.line || "";
const caseUrl = (g, at) => `case.html?id=${g.id}${at ? "#" + at : ""}`;
const [first, ...rest] = DOCS;

$("lead").innerHTML = `
  <a class="pic" href="${caseUrl(first)}" tabindex="-1" aria-hidden="true"><img src="${first.cover}" alt="" width="1600" height="900"></a>
  <div>
    <h2><a href="${caseUrl(first)}">${first.title}</a></h2>
    <p class="kind">${first.sub}, ${first.team}</p>
    <p class="text">${first.summary.goal}</p>
    <div class="btns"><a class="btn" href="${caseUrl(first)}">기획서 보기</a><a class="link" href="${caseUrl(first, "rev")}">보완 기획서</a></div>
  </div>`;
$("grid").innerHTML = rest.map(g => `<a class="card" href="${caseUrl(g)}">
  <span class="pic"><img src="assets/media/row-${g.id}.jpg" alt="" width="960" height="640" loading="lazy"></span>
  <h2>${g.title}</h2>
  <p>${g.sub}, ${g.team}</p></a>`).join("");

$("topic-list").innerHTML = TOPICS.map(([t, a]) => `<details><summary>${t}</summary><ul>${a.map(([id, at, s]) => `<li><a href="${caseUrl(byId(id), at)}"><span>${byId(id).title}</span><b>${s}</b></a></li>`).join("")}</ul></details>`).join("");
$("index-list").innerHTML = GAMES.filter(g => !g.docUrl).map(g => `<li><b>${g.title}</b><span>${g.sub}</span><span>${g.year || ""}</span></li>`).join("");
