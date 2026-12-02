const grid = document.getElementById("project-grid");

// 每張卡片輪流使用的漸層配色；projects.js 裡可用 colors: ["#hex", "#hex"] 自訂
const GRADIENTS = [
  ["#7c3aed", "#ec4899"],
  ["#06b6d4", "#3b82f6"],
  ["#f97316", "#ef4444"],
  ["#10b981", "#06b6d4"],
  ["#8b5cf6", "#06b6d4"],
  ["#f59e0b", "#ec4899"]
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

PROJECTS.forEach((p, i) => {
  const [c1, c2] = p.colors || GRADIENTS[i % GRADIENTS.length];
  const card = el("article", "card reveal");
  card.style.setProperty("--c1", c1);
  card.style.setProperty("--c2", c2);
  card.style.transitionDelay = `${(i % 3) * 80}ms`;

  const inner = el("div", "card-inner");

  const thumb = el("div", "thumb");
  thumb.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    img.loading = "lazy";
    thumb.appendChild(img);
  }
  inner.appendChild(thumb);

  const body = el("div", "card-body");
  body.appendChild(el("h3", "", p.title));
  body.appendChild(el("p", "", p.description));

  const tags = el("ul", "tags");
  (p.tags || []).forEach(t => tags.appendChild(el("li", "", t)));
  body.appendChild(tags);

  const links = el("div", "card-links");
  [["原始碼", p.repo], ["Demo", p.demo]].forEach(([label, href]) => {
    if (!href) return;
    const a = el("a", "", label + " ↗");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    links.appendChild(a);
  });
  body.appendChild(links);

  inner.appendChild(body);
  card.appendChild(inner);
  grid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();

// 捲動到畫面時淡入
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(n => observer.observe(n));

// 深淺色切換（記住使用者選擇）
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) {}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});
