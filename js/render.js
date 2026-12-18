/* Membuat kartu project & sertifikat dari js/data.js. Biasanya tidak perlu diedit. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cls = ["one","two","three","four"];

/* PROJECT */
const projKeys = Object.keys(projectDetails);
const filterOf = p => /system/i.test(p.category) ? "system" : /web/i.test(p.category) ? "web" : "other";
const projGrid = document.querySelector(".projects-grid");
if (projGrid) projGrid.innerHTML = projKeys.map((k,i) => {
  const p = projectDetails[k], n = String(i+1).padStart(2,"0");
  const bg = p.img ? ` style="background-image:url('assets/images/projects/${esc(p.img)}');background-size:cover;background-position:center"` : "";
  return `<article class="project-card reveal" data-category="${filterOf(p)}">
    <div class="project-image project-image-${cls[i%4]}"${bg}><span>PROJECT<br>${n}</span></div>
    <div class="project-body">
      <div class="project-top"><span>${n} / ${filterOf(p).toUpperCase()}</span><span>${esc(p.year)}</span></div>
      <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
      <div class="tech-tags">${p.tools.slice(0,3).map(t=>`<span>${esc(t)}</span>`).join("")}</div>
      <button class="project-link open-project" data-project="${esc(k)}">View Project <span>↗</span></button>
    </div></article>`;
}).join("");

/* SERTIFIKAT */
const certGrid = document.querySelector(".certificate-grid");
if (certGrid) certGrid.innerHTML = CERTIFICATES.map(c => `<article class="certificate-card reveal">
  <div class="certificate-thumb"><img src="assets/certificates/${esc(c.img)}" alt="${esc(c.title)}" loading="lazy"></div>
  <div class="certificate-info"><span>${esc(c.label)}</span><h3>${esc(c.title)}</h3><small>${esc(c.year)}</small></div></article>`).join("");

/* LIHAT LEBIH BANYAK (dipakai project & sertifikat) */
function setupMore(btnId, itemSel, limit, getList) {
  const btn = document.getElementById(btnId); if (!btn) return () => {};
  let open = false;
  const update = () => {
    const items = getList();
    items.forEach((el,i) => el.style.display = (open || i < limit) ? "" : "none");
    btn.style.display = items.length > limit ? "" : "none";
    const label = btn.querySelector(".more-label");
    if (label) label.textContent = open ? "Lihat Lebih Sedikit" : "Lihat Lebih Banyak";
    btn.classList.toggle("active", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => { open = !open; update(); });
  update(); return update;
}
const projCards = [...document.querySelectorAll(".project-card")];
let projFilter = "all";
const projUpdate = setupMore("seeMoreProjects", ".project-card", PROJECTS_VISIBLE,
  () => { projCards.forEach(c => c.style.display = "none"); return projCards.filter(c => projFilter==="all" || c.dataset.category===projFilter); });
document.querySelectorAll(".filter-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".filter-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  projFilter = b.dataset.filter || "all";
  projUpdate();
}));
setupMore("seeMoreCerts", ".certificate-card", CERTS_VISIBLE, () => [...document.querySelectorAll(".certificate-card")]);
