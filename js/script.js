/* ============================================================
   CONFIG — Edit real links & emergency details here.
   Links set to "#" show as placeholders until replaced.
   ============================================================ */
const CONFIG = {
  email: "nishantshrestha300@gmail.com",
  // ☎️ EMERGENCY: add a number like "+97798XXXXXXXX" to enable reveal.
  // Leave "" to keep it hidden. NEVER commit a number you don't want public.
  emergencyPhone: "",
  bloodGroup: "",       // e.g. "B+"
  medicalConditions: "",// e.g. "Asthma"
  allergies: "",        // e.g. "Penicillin"
  medication: "",       // e.g. "Inhaler (Blue)"
  socials: {
    github:    { label:"GitHub",    user:"@NishantShrestha09", url:"https://github.com/NishantShrestha09", icon:"🐙" },
    facebook:  { label:"Facebook",  user:"Add your link", url:"#", icon:"📘" },
    instagram: { label:"Instagram", user:"Add your link", url:"#", icon:"📷" },
    whatsapp:  { label:"WhatsApp",  user:"Add your link", url:"#", icon:"💬" },
    linkedin:  { label:"LinkedIn",  user:"Add your link", url:"#", icon:"💼" },
    youtube:   { label:"YouTube",   user:"Add your link", url:"#", icon:"▶️" },
    email:     { label:"Email",     user:"nishantshrestha300@gmail.com", url:"mailto:nishantshrestha300@gmail.com", icon:"✉️" }
  }
};
const $ = s => document.querySelector(s);

/* --- Toast notification --- */
let toastTimer;
function showToast(msg){
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* --- Emergency medical fields (only filled if configured) --- */
if (CONFIG.bloodGroup)          $("#bloodGroup").textContent = CONFIG.bloodGroup;
if (CONFIG.medicalConditions)   $("#medConditions").textContent = CONFIG.medicalConditions;
if (CONFIG.allergies)           $("#allergies").textContent = CONFIG.allergies;
if (CONFIG.medication)          $("#medication").textContent = CONFIG.medication;

/* --- Emergency contact reveal (privacy control) --- */
$("#revealContactBtn").addEventListener("click", () => {
  const t = $("#emContactText"), n = CONFIG.emergencyPhone.replace(/\s/g, "");
  if (n) {
    t.innerHTML = `Emergency contact: <b>${CONFIG.emergencyPhone}</b>`;
    const call = $("#emCallLink"); call.href = "tel:" + n; call.hidden = false;
    $("#revealContactBtn").textContent = "📞 Number revealed — tap call button";
  } else {
    t.innerHTML = "⚠️ No emergency number added yet. Nishant: set <b>CONFIG.emergencyPhone</b> in <code>js/script.js</code>.";
  }
});

/* --- Socials (hero / contact mini + full grid) --- */
const socialEntries = Object.values(CONFIG.socials);
$("#heroSocials").innerHTML = socialEntries.slice(0,5)
  .map(s => `<a href="${s.url}" target="_blank" rel="noopener" title="${s.label}" aria-label="${s.label}">${s.icon}</a>`).join("");
$("#contactSocials").innerHTML = $("#heroSocials").innerHTML;
$("#socialGrid").innerHTML = socialEntries.map(s =>
  `<a class="social-card" href="${s.url}" target="_blank" rel="noopener">
     <span class="ic">${s.icon}</span><span><strong>${s.label}</strong><small>${s.user}</small></span></a>`).join("");

/* --- Rotating roles (typewriter) --- */
const roles = ["Robotics Innovator","Inventor","Electronics Enthusiast","Robotics Instructor","AI Builder","IoT Explorer"];
let ri = 0, ci = roles[0].length, deleting = false;
(function type(){
  const word = roles[ri];
  $("#typed").textContent = word.slice(0, ci);
  if (!deleting && ci === word.length) { deleting = true; return setTimeout(type, 1600); }
  if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  ci += deleting ? -1 : 1;
  setTimeout(type, deleting ? 38 : 75);
})();

/* --- Reveal on scroll + counters + skill bars --- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const sibs = e.target.parentElement ? [...e.target.parentElement.children].filter(c => c.classList.contains("reveal")) : [];
  if (sibs.length > 1) e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target) * 70, 350) + "ms";
  e.target.classList.add("visible");
  e.target.querySelectorAll(".count").forEach(runCounter);
  e.target.querySelectorAll(".bar i").forEach(b => b.style.width = b.dataset.w + "%");
  io.unobserve(e.target);
}), { threshold: 0.12 });
document.querySelectorAll(".reveal, .hero").forEach(el => io.observe(el));
function runCounter(el){
  if (el.dataset.done) return; el.dataset.done = 1;
  const target = +el.dataset.count; let n = 0;
  const t = setInterval(() => { n++; el.textContent = n; if (n >= target) clearInterval(t); }, 55);
}

/* --- Projects: render + filter + modal --- */
const grid = $("#projectGrid"), modal = $("#projectModal");
function renderProjects(filter = "all"){
  grid.innerHTML = window.PROJECTS
    .filter(p => filter === "all" || p.category === filter)
    .map((p, i) => `
    <article class="project-card" style="animation-delay:${i * 70}ms" data-idx="${window.PROJECTS.indexOf(p)}" tabindex="0" role="button" aria-label="View ${p.name}">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="pc-body">
        <span class="pc-cat">${p.category}</span>
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="pc-meta"><span class="pc-status">${p.status}</span><span class="pc-link">Details →</span></div>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".project-card").forEach(c => {
    const open = () => openProject(+c.dataset.idx);
    c.addEventListener("click", open);
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}
function openProject(i){
  const p = window.PROJECTS[i];
  $("#modalImg").src = p.image; $("#modalImg").alt = p.name;
  $("#modalTitle").textContent = p.name;
  $("#modalDesc").textContent = p.desc;
  $("#modalProblem").textContent = p.problem;
  $("#modalMechanism").textContent = p.mechanism;
  $("#modalResearch").textContent = p.research;
  $("#modalTech").innerHTML = p.tech.map(t => `<span>${t}</span>`).join("");
  $("#modalStatus").textContent = p.status;
  const demo = $("#modalDemo");
  demo.hidden = !p.demo; if (p.demo) demo.href = p.demo;
  modal.showModal();
}
renderProjects();
$("#filters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  renderProjects(e.target.dataset.filter);
});
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* --- Nav: mobile menu + shadow on scroll --- */
$("#navToggle").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#navToggle").setAttribute("aria-expanded", open);
});
$("#navLinks").addEventListener("click", e => { if (e.target.tagName === "A") $("#navLinks").classList.remove("open"); });
addEventListener("scroll", () => $("#topnav").classList.toggle("scrolled", scrollY > 30), { passive: true });

/* --- Save contact (vCard download — handy after NFC tap) --- */
$("#saveContactBtn").addEventListener("click", () => {
  const vcf = ["BEGIN:VCARD","VERSION:3.0","FN:Nishant Shrestha",
    "TITLE:Robotics Instructor & Innovator",
    `EMAIL:${CONFIG.email}`,
    "ADR:;;Rampur;Biratnagar;;;Nepal",
    `URL:${CONFIG.socials.github.url}`,"END:VCARD"].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([vcf], { type: "text/vcard" }));
  a.download = "Nishant-Shrestha.vcf"; a.click();
  URL.revokeObjectURL(a.href);
  showToast("💾 Contact saved!");
});

/* --- Share --- */
$("#shareBtn").addEventListener("click", async () => {
  const data = { title: "Nishant Shrestha — Robotics Innovator", text: "NFC digital identity of Nishant Shrestha, Robotics Innovator from Biratnagar, Nepal", url: location.href };
  if (navigator.share) { try { await navigator.share(data); } catch {} }
  else { const btn = $("#shareBtn"), orig = btn.innerHTML; await navigator.clipboard.writeText(location.href); btn.textContent = "✅ Link copied!"; showToast("🔗 Link copied!"); setTimeout(() => btn.innerHTML = orig, 2000); }
});

/* --- Contact form → mailto (no backend needed) --- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")}`);
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(f.get("subject"))}&body=${body}`;
});

$("#year").textContent = new Date().getFullYear();

/* --- AI Bike photo carousel (buttons + dots + swipe) --- */
(function initBikeCarousel(){
  const root = $("#bikeCarousel"); if (!root) return;
  const track = root.querySelector(".bc-track");
  const slides = track.children.length;
  const dotsBox = root.querySelector(".bc-dots");
  let idx = 0, startX = null;
  dotsBox.innerHTML = Array.from({length: slides}, (_, i) => `<span class="${i === 0 ? "active" : ""}"></span>`).join("");
  const dots = dotsBox.children;
  function go(n){
    idx = (n + slides) % slides;
    track.style.transform = `translateX(-${idx * 100}%)`;
    Array.from(dots).forEach((d, i) => d.classList.toggle("active", i === idx));
  }
  root.querySelector(".bc-prev").addEventListener("click", () => go(idx - 1));
  root.querySelector(".bc-next").addEventListener("click", () => go(idx + 1));
  root.addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive: true });
  root.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
})();

/* --- Scroll progress bar + back-to-top --- */
(function scrollFx(){
  const bar = $("#scrollProgress"), backTop = $("#backTop");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  addEventListener("scroll", () => {
    const d = document.documentElement, max = d.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    backTop.classList.toggle("show", scrollY > 600);
  }, { passive: true });
  backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
})();

/* --- Bottom-nav scrollspy (highlight current section tab) --- */
(function scrollSpy(){
  const links = [...document.querySelectorAll(".bottom-nav a")];
  if (!links.length) return;
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  ["home", "bike", "emergency", "projects", "contact"].forEach(id => {
    const s = document.getElementById(id); if (s) spy.observe(s);
  });
})();

/* --- Accent theme switcher (persisted) --- */
(function themeInit(){
  const saved = document.documentElement.dataset.theme || "blue";
  document.querySelectorAll(".tdot").forEach(d => d.classList.toggle("active", d.dataset.themeSet === saved));
  document.querySelector(".theme-dots")?.addEventListener("click", e => {
    const btn = e.target.closest(".tdot"); if (!btn) return;
    const t = btn.dataset.themeSet;
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("ns-theme", t); } catch {}
    document.querySelectorAll(".tdot").forEach(d => d.classList.toggle("active", d === btn));
    showToast("🎨 Theme: " + t[0].toUpperCase() + t.slice(1));
  });
})();

/* --- Touch ripple + haptic buzz on buttons --- */
(function rippleFx(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("pointerdown", e => {
    try { navigator.vibrate && navigator.vibrate(8); } catch {}
    const b = e.target.closest(".action-btn,.btn"); if (!b) return;
    const r = b.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2;
    const s = document.createElement("span"); s.className = "ripple";
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  });
})();

/* --- Photo tap: spark burst --- */
(function sparkFx(){
  const ring = $("#photoRing"); if (!ring) return;
  const burst = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#00cfff", "#7c5cff", "#ffd166", "#3ddc97"];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("span"); s.className = "spark";
      const a = (Math.PI * 2 * i) / 16 + Math.random() * .5, d = 70 + Math.random() * 60;
      s.style.setProperty("--tx", Math.cos(a) * d + "px");
      s.style.setProperty("--ty", Math.sin(a) * d + "px");
      s.style.background = colors[i % colors.length];
      ring.appendChild(s); setTimeout(() => s.remove(), 900);
    }
    try { navigator.vibrate && navigator.vibrate([12, 40, 12]); } catch {}
  };
  ring.addEventListener("click", burst);
  ring.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); burst(); } });
})();

/* --- Bottom-sheet modal: swipe down to close --- */
(function modalSwipe(){
  const dlg = $("#projectModal"); if (!dlg) return;
  let startY = null, dy = 0;
  dlg.addEventListener("touchstart", e => { startY = e.touches[0].clientY; dy = 0; dlg.style.transition = "none"; }, { passive: true });
  dlg.addEventListener("touchmove", e => {
    if (startY === null || dlg.scrollTop > 0) return;
    dy = e.touches[0].clientY - startY;
    if (dy > 0) dlg.style.transform = `translateY(${dy * .55}px)`;
  }, { passive: true });
  dlg.addEventListener("touchend", () => {
    dlg.style.transition = "transform .25s ease";
    if (dy > 110) dlg.close();
    dlg.style.transform = "";
    startY = null;
  });
  dlg.addEventListener("close", () => { dlg.style.transform = ""; dlg.style.transition = ""; });
})();

/* --- Live Biratnagar (Asia/Kathmandu) clock --- */
(function npClock(){
  const el = $("#npTime"); if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const tick = () => { el.textContent = fmt.format(new Date()) + " NPT"; };
  tick(); setInterval(tick, 1000);
})();
