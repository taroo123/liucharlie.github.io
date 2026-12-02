const grid = document.getElementById("project-grid");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

PROJECTS.forEach((p, i) => {
  const card = el("article", "card");

  const thumb = el("div", "thumb");
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    img.loading = "lazy";
    thumb.appendChild(img);
  } else {
    thumb.textContent = String(i + 1).padStart(2, "0");
  }
  card.appendChild(thumb);

  const body = el("div", "card-body");
  body.appendChild(el("h3", "", p.title));
  body.appendChild(el("p", "", p.description));

  const tags = el("ul", "tags");
  (p.tags || []).forEach(t => tags.appendChild(el("li", "", t)));
  body.appendChild(tags);

  const links = el("div", "card-links");
  [["原始碼", p.repo], ["Demo", p.demo]].forEach(([label, href]) => {
    if (!href) return;
    const a = el("a", "", label + " →");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    links.appendChild(a);
  });
  body.appendChild(links);

  card.appendChild(body);
  grid.appendChild(card);
});

document.getElementById("year").textContent = new Date().getFullYear();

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
