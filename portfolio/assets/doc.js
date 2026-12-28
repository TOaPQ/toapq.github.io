// 기획서 읽는 곳에서 같이 쓰는 것: 목차 표시, 사진 크게 보기
let heads = [], tick = false, lastOn;
function spy(root) {
  lastOn = null;
  heads = [...root.querySelectorAll(".toc a")].map(a => [root.querySelector(`.doc [id="${a.hash.slice(1).replace("rev-", "")}"]`), a]).filter(x => x[0]);
  mark();
}
function mark() {
  tick = false; if (!heads.length) return;
  let now = heads[0];
  for (const h of heads) { if (h[0].getBoundingClientRect().top < 150) now = h; else break; }
  if (now[1] === lastOn) return; lastOn = now[1];
  const toc = now[1].closest(".toc");
  toc.querySelectorAll(".on").forEach(x => x.classList.remove("on"));
  now[1].classList.add("on"); now[1].closest(".toc>ol>li").classList.add("on");
  const box = toc.querySelector("ol"); if (box.scrollHeight > box.clientHeight) box.scrollTop = now[1].offsetTop - box.clientHeight / 2;
  toc.querySelector("button span").textContent = now[1].closest(".toc>ol>li").querySelector("a").textContent;
}
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(mark); } }, { passive: true });
document.addEventListener("click", e => {
  const t = document.querySelector(".toc"); if (!t) return;
  if (e.target.closest(".toc button")) t.classList.toggle("open"); else if (e.target.closest(".toc a") || !e.target.closest(".toc")) t.classList.remove("open");
  t.querySelector("button").setAttribute("aria-expanded", t.classList.contains("open"));
});
function zoomer(getItems) {
  const d = document.createElement("dialog"); d.className = "zoom";
  d.innerHTML = `<img alt=""><p></p><div><button data-d="-1">이전</button><button data-d="0" autofocus>닫기</button><button data-d="1">다음</button></div>`;
  document.body.append(d);
  let items = [], n = 0;
  const show = k => { n = (k + items.length) % items.length; const i = items[n]; d.querySelector("img").src = i.src; d.querySelector("img").alt = i.alt; d.querySelector("p").textContent = i.closest("figure")?.querySelector("figcaption")?.textContent || ""; };
  d.addEventListener("click", e => { const b = e.target.closest("button"); if (b && +b.dataset.d) return show(n + +b.dataset.d); d.close(); });
  d.addEventListener("keydown", e => { if (e.key === "ArrowRight") show(n + 1); if (e.key === "ArrowLeft") show(n - 1); });
  document.addEventListener("click", e => {
    const t = e.target.closest(".doc figure, .gallery button"); if (!t) return;
    items = getItems(t); show(items.indexOf(t.querySelector("img"))); d.showModal();
  });
}
// 문서만 따로 연 화면
if (document.body.classList.contains("alone")) {
  if (self !== top) document.body.classList.add("framed");
  spy(document); zoomer(() => [...document.querySelectorAll(".doc figure img")]);
  document.querySelector(".print").addEventListener("click", () => { document.querySelectorAll(".doc img").forEach(i => i.loading = "eager"); Promise.all([...document.images].map(i => i.decode().catch(() => 0))).then(() => print()); });
}
