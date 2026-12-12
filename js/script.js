"use strict";
const $ = (s) => document.querySelector(s);
const make = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
// Generic renderer: builds one element per array item (no per-item code in HTML).
const renderList = (box, items, build) => {
  box.replaceChildren(...items.map(build));
};

async function loadPortfolio() {
  const status = $("#status");
  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    render(data);
    status.hidden = true;
    $("#main").hidden = false;
    initFeatures();
  } catch (err) {
    status.classList.add("error");
    status.setAttribute("role", "alert");
    status.textContent = "Sorry, the portfolio could not be loaded (" + err.message + "). Please check your connection and refresh the page.";
  }
}

function render(d) {
  const p = d.personalInfo;
  document.title = p.name + " | Portfolio";
  $("#brand").textContent = p.name;
  $("#heroName").textContent = p.name;
  $("#heroRole").textContent = p.role;
  $("#heroTagline").textContent = p.tagline;
  const cta = $("#heroCta");
  cta.textContent = p.cta.label;
  cta.href = p.cta.href;
  const img = $("#heroImg");
  img.src = p.profileImage.src;
  img.alt = p.profileImage.alt;

  renderList($("#aboutText"), p.about, (t) => make("p", "", t));
  renderList($("#interests"), p.interests, (t) => make("li", "", t));
  $("#goals").textContent = p.goals;

  renderList($("#skillsGrid"), d.skills, (s) => {
    const card = make("article", "card");
    card.append(make("h3", "", s.category));
    const ul = make("ul", "tags");
    ul.append(...s.items.map((i) => make("li", "", i)));
    card.append(ul);
    return card;
  });

  renderList($("#projectsGrid"), d.projects, (pr) => {
    const card = make("article", "card project");
    card.dataset.tech = pr.technologies.join("|");
    const im = make("img");
    im.src = pr.image;
    im.alt = pr.imageAlt || "Preview of " + pr.title;
    im.loading = "lazy";
    im.width = 500;
    im.height = 300;
    const ul = make("ul", "tags");
    ul.append(...pr.technologies.map((t) => make("li", "", t)));
    const a = make("a", "", "View on GitHub");
    a.href = pr.link;
    a.target = "_blank";
    a.rel = "noopener";
    card.append(im, make("h3", "", pr.title), make("p", "", pr.description), ul, a);
    return card;
  });
  buildFilters(d.projects);

  renderList($("#eduList"), d.education, (e) => {
    const card = make("article", "card");
    card.append(make("h3", "", e.institution), make("p", "", e.program),
      make("p", "meta", e.dates), make("p", "", e.description));
    return card;
  });

  const mail = $("#email");
  mail.textContent = p.email;
  mail.href = "mailto:" + p.email;
  renderList($("#socials"), d.socialLinks, (s) => {
    const li = make("li");
    const a = make("a", "", s.name);
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener";
    li.append(a);
    return li;
  });
  $("#footerText").textContent = "\u00A9 " + new Date().getFullYear() + " " + p.name + ". All rights reserved.";
}

// Feature 1: project filter (buttons generated from the technologies in the JSON)
function buildFilters(projects) {
  const techs = [...new Set(projects.flatMap((p) => p.technologies))].sort();
  const box = $("#filters");
  renderList(box, ["All", ...techs], (t) => {
    const b = make("button", "chip", t);
    b.type = "button";
    b.setAttribute("aria-pressed", String(t === "All"));
    b.addEventListener("click", () => {
      box.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      let shown = 0;
      document.querySelectorAll(".project").forEach((card) => {
        const match = t === "All" || card.dataset.tech.split("|").includes(t);
        card.hidden = !match;
        if (match) shown++;
      });
      $("#noMatch").hidden = shown > 0;
    });
    return b;
  });
}

function initFeatures() {
  // Feature 2: mobile menu
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Feature 3: dark/light mode (remembered when storage is available)
  const themeBtn = $("#themeBtn"), root = document.documentElement;
  const setTheme = (dark) => {
    root.dataset.theme = dark ? "dark" : "light";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.textContent = dark ? "Light mode" : "Dark mode";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* storage unavailable */ }
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* ignore */ }
  setTheme(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  themeBtn.addEventListener("click", () => setTheme(root.dataset.theme !== "dark"));

  // Feature 4: back-to-top button
  const topBtn = $("#topBtn");
  window.addEventListener("scroll", () => { topBtn.hidden = window.scrollY < 400; });
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Feature 5: highlight the nav link of the section being viewed
  const links = [...nav.querySelectorAll("a")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.removeAttribute("aria-current"));
        const active = links.find((l) => l.getAttribute("href") === "#" + en.target.id);
        if (active) active.setAttribute("aria-current", "true");
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach((s) => observer.observe(s));
}

loadPortfolio();
