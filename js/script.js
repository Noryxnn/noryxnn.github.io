// ---------------------------------------------------------------
// Rendering + small interactions. Content comes from data.js.
// ---------------------------------------------------------------

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Skills ---------- */
(function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = SKILLS.map(group => `
    <div class="skill-card">
      <h3>${group.group}</h3>
      <div class="chip-row">
        ${group.items.map(i => `<span class="chip">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
})();

/* ---------- Experience timeline ---------- */
(function renderExperience() {
  const el = document.getElementById("timeline");
  el.innerHTML = EXPERIENCE.map(job => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-top">
          <h3>${job.role}</h3>
          <span class="timeline-date">${job.date}</span>
        </div>
        <p class="timeline-org">${job.org} — ${job.location}</p>
        <ul class="bullet-list">
          ${job.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
        ${job.link ? `
          <div class="project-links">
            <a href="${job.link}" target="_blank" rel="noopener" class="ext-link">${job.linkLabel || "View site"}</a>
          </div>
        ` : ""}
      </div>
    </div>
  `).join("");
})();

/* ---------- Projects ---------- */
(function renderProjects() {
  const el = document.getElementById("projectsList");
  el.innerHTML = PROJECTS.map((p, idx) => `
    <article class="project-card ${p.media.length ? "has-media" : ""} ${p.media.length > 2 ? "wide-media" : ""}" style="--i:${idx}">
      ${p.media.length ? `
        <div class="project-media ${p.media.length > 2 ? "media-grid" : ""}">
          ${p.media.map(m => `
            <button class="media-thumb" data-src="${m.src}" data-type="${m.type}" data-alt="${m.alt}" aria-label="View larger: ${m.alt}">
              ${m.type === "video"
                ? `<video src="${m.src}" autoplay loop muted playsinline></video>`
                : `<img src="${m.src}" alt="${m.alt}" loading="lazy">`}
            </button>
          `).join("")}
        </div>
      ` : ""}
      <div class="project-body">
        <div class="project-head">
          <h3>${p.title}</h3>
          <span class="project-date">${p.date}</span>
        </div>
        <p class="project-meta">${p.role} / ${p.location}</p>
        <p class="project-summary">${p.summary}</p>
        <ul class="bullet-list compact">
          ${p.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
        ${p.links.length ? `
          <div class="project-links">
            ${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener" class="ext-link">${l.label}</a>`).join("")}
          </div>` : ""}
      </div>
    </article>
  `).join("");

  // Lightbox wiring
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  document.querySelectorAll(".media-thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.type === "video") {
        lightboxVideo.src = btn.dataset.src;
        lightboxVideo.style.display = "block";
        lightboxImg.style.display = "none";
        lightboxVideo.play();
      } else {
        lightboxImg.src = btn.dataset.src;
        lightboxImg.alt = btn.dataset.alt;
        lightboxImg.style.display = "block";
        lightboxVideo.style.display = "none";
      }
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightboxVideo.pause();
  };
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
})();

/* ---------- Sticky nav shrink + active link highlight ---------- */
const nav = document.getElementById("nav");
const sections = document.querySelectorAll("main > section[id]");
const navLinkEls = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-45% 0px -45% 0px" });
sections.forEach(s => observer.observe(s));

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open");
});
navLinkEls.forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.classList.remove("open");
}));

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".section-head, .skill-card, .timeline-item, .project-card, .edu-card, .about-text, .about-stats");
revealEls.forEach(el => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* ---------- Smooth anchor scrolling with nav offset ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href").slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});
