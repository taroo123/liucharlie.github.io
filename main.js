const grid = document.getElementById("project-grid");

// 沒有截圖時的封面配色；projects.js 裡可用 colors: ["#hex", "#hex"] 自訂
const GRADIENTS = [
  ["#10b4d8", "#2563eb"],
  ["#1f2329", "#10b4d8"],
  ["#0ea5a4", "#10b4d8"],
  ["#334155", "#0a93b2"]
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function iconLink(href, icon, label) {
  const a = el("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", label);
  a.appendChild(el("i", icon));
  return a;
}

PROJECTS.forEach((p, i) => {
  const [c1, c2] = p.colors || GRADIENTS[i % GRADIENTS.length];
  const card = el("article", "work reveal");
  card.style.transitionDelay = `${(i % 3) * 90}ms`;

  const thumb = el("div", "work-thumb");
  thumb.style.setProperty("--c1", c1);
  thumb.style.setProperty("--c2", c2);
  thumb.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    img.loading = "lazy";
    thumb.appendChild(img);
  }

  const overlay = el("div", "work-overlay");
  if (p.repo) overlay.appendChild(iconLink(p.repo, "fa-brands fa-github", "原始碼"));
  if (p.demo) overlay.appendChild(iconLink(p.demo, "fa-solid fa-arrow-up-right-from-square", "Demo"));
  if (overlay.children.length) thumb.appendChild(overlay);
  card.appendChild(thumb);

  const body = el("div", "work-body");
  body.appendChild(el("h3", "", p.title));
  body.appendChild(el("p", "", p.description));
  const tags = el("ul", "tags");
  (p.tags || []).forEach(t => tags.appendChild(el("li", "", t)));
  body.appendChild(tags);
  card.appendChild(body);

  grid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();

// 其他區塊也加上淡入
document.querySelectorAll(".section-title, .about-grid, .service, .resume-grid > div, .contact-item")
  .forEach(n => n.classList.add("reveal"));

const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(n => revealer.observe(n));

// 導覽列：捲動陰影、目前區塊高亮、手機選單
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("nav-links");
const links = [...navLinks.querySelectorAll("a")];

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

document.getElementById("menu-toggle").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
links.forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
