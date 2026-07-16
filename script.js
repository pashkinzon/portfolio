const projects = {
  layout: {
    title: "Layoutbausteine Dynamik Dashboard",
    image: "assets/project-layout-dashboard.png",
    imageAlt: "Recreated layout performance dashboard with KPI cards and charts",
    imageCaption: "Recreated interface · anonymized data",
    context: "I identified the opportunity for a business-facing analytics dashboard that could explain how store layout changes relate to performance before and after a transition. I took it from the initial idea to a complete working product.",
    contribution: "I created the entire solution from zero: concept, data structure, comparison logic, KPI definitions, interface, charts, labels, tooltips, and export-oriented views. Every part of the dashboard—from the analytical model to the user experience—was designed and built by me.",
    tools: "JavaScript, HTML/CSS, dashboard UX, KPI logic, data modeling, sales/category analysis, business communication.",
    outcome: "The finished dashboard turned my original idea into a reusable decision-support tool for non-technical users. Around 30 people across Assortment Support, Space Planning, and Advisory Services use it every week.",
  },
  fuks: {
    title: "FUKS Assortment-Shift Dashboard",
    image: "assets/project-fuks-dashboard.png",
    imageAlt: "Assortment analysis dashboard with KPI cards and product gallery",
    imageCaption: "Product movement made visible at a glance",
    context: "An interactive assortment-shift dashboard for understanding which products stayed, were added, were removed, or moved outside a core assortment.",
    contribution: "I built the frontend logic for file upload, filtering, KPI cards, product gallery views, percentage distributions, and a detailed table that turns assortment movement into clear visual signals.",
    tools: "JavaScript, HTML/CSS, Excel/CSV handling, data cleaning, KPI development, product gallery UI, filter logic.",
    outcome: "The dashboard makes assortment changes easier to review and communicate. About 20 people in Assortment Support use it every month.",
  },
  cafe: {
    title: "Local Café / Restaurant Website",
    image: "assets/project-cafe-website.png",
    imageAlt: "Responsive restaurant website with menu and ordering interface",
    imageCaption: "Customer-facing menu and ordering experience",
    context: "A responsive website and ordering-oriented menu interface for a local food business, built to be useful for customers and easy for staff to maintain.",
    contribution: "I designed and developed the interface, menu structure, basket-style order flow, multilingual content areas, and an admin area for updating menu items, prices, highlights, and configuration.",
    tools: "HTML/CSS, JavaScript, Node.js, responsive UI, file-based persistence, admin panel development, UX writing.",
    outcome: "The website is publicly available for anyone who wants to review prices or contact the café. It shows that I can build practical end-to-end tools, not only analytical dashboards.",
  }
};

const projectsDe = {
  layout: {
    title: "Layoutbausteine-Dynamik-Dashboard",
    imageAlt: "Nachgebildetes Dashboard zur Analyse der Layout-Performance mit KPIs und Diagrammen",
    imageCaption: "Nachgebildete Oberfläche · anonymisierte Daten",
    context: "Ich erkannte die Chance für ein businessorientiertes Analyse-Dashboard, das den Zusammenhang zwischen Filialumbauten und der Performance vor und nach einer Umstellung erklärt. Von der ersten Idee entwickelte ich es zu einem vollständigen, funktionierenden Produkt.",
    contribution: "Ich entwickelte die gesamte Lösung von Grund auf: Konzept, Datenstruktur, Vergleichslogik, KPI-Definitionen, Oberfläche, Diagramme, Beschriftungen, Tooltips und exportorientierte Ansichten. Vom analytischen Modell bis zur User Experience wurde jeder Teil von mir konzipiert und umgesetzt.",
    tools: "JavaScript, HTML/CSS, Dashboard-UX, KPI-Logik, Datenmodellierung, Sales- und Kategorieanalyse, Business-Kommunikation.",
    outcome: "Das fertige Dashboard machte aus meiner ursprünglichen Idee ein wiederverwendbares Entscheidungswerkzeug für nichttechnische Nutzer. Rund 30 Personen aus Sortiment Begleitung, Space Planning und Beratungsservice nutzen es wöchentlich."
  },
  fuks: {
    title: "FUKS Sortimentsverschiebungs-Dashboard",
    imageAlt: "Dashboard zur Sortimentsanalyse mit KPI-Karten und Produktgalerie",
    imageCaption: "Produktbewegungen auf einen Blick sichtbar",
    context: "Ein interaktives Dashboard zur Analyse von Sortimentsverschiebungen: Welche Produkte blieben, wurden hinzugefügt, entfernt oder aus dem Kernsortiment verschoben?",
    contribution: "Ich entwickelte die Frontend-Logik für Datei-Upload, Filter, KPI-Karten, Produktgalerien, prozentuale Verteilungen und eine Detailtabelle, die Sortimentsbewegungen in klare visuelle Signale übersetzt.",
    tools: "JavaScript, HTML/CSS, Excel-/CSV-Verarbeitung, Datenbereinigung, KPI-Entwicklung, Produktgalerie-UI, Filterlogik.",
    outcome: "Das Dashboard erleichtert die Prüfung und Kommunikation von Sortimentsänderungen. Rund 20 Personen aus Sortiment Begleitung nutzen es monatlich."
  },
  cafe: {
    title: "Website für ein lokales Café / Restaurant",
    imageAlt: "Responsive Restaurant-Website mit Speisekarte und Bestelloberfläche",
    imageCaption: "Kundenorientierte Menü- und Bestellerfahrung",
    context: "Eine responsive Website mit bestellorientierter Speisekarte für einen lokalen Gastronomiebetrieb – nützlich für Gäste und leicht vom Personal zu pflegen.",
    contribution: "Ich konzipierte und entwickelte die Oberfläche, Menüstruktur, den warenkorbartigen Bestellablauf, mehrsprachige Inhaltsbereiche und einen Admin-Bereich zur Pflege von Gerichten, Preisen, Highlights und Konfiguration.",
    tools: "HTML/CSS, JavaScript, Node.js, responsive UI, dateibasierte Speicherung, Admin-Panel-Entwicklung, UX Writing.",
    outcome: "Die Website ist öffentlich zugänglich, um Preise anzusehen oder das Café zu kontaktieren. Sie zeigt, dass ich praktische End-to-End-Werkzeuge bauen kann – nicht nur Analyse-Dashboards."
  }
};

const translations = {
  en: {
    "nav.about": "About", "nav.projects": "Projects", "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.tagline": "I turn messy data into clear dashboards and useful tools.", "hero.projects": "View projects", "hero.cv": "Open CV", "hero.contact": "Contact me",
    "featured.label": "Featured project", "featured.title": "Layout impact dashboard", "featured.copy": "Conceived and built entirely from scratch—from the original idea and KPI logic to the complete working dashboard.", "featured.usage": "<strong>30 people</strong> across Assortment Support, Space Planning, and Advisory Services use it every week.",
    "more.label": "More projects", "more.assortment": "<strong>Assortment & product analysis.</strong><br />Turning product movement into a fast, visual review workflow.", "more.assortmentUsage": "<strong>About 20 people</strong> in Assortment Support use it every month.", "more.cafe": "<strong>Local business website.</strong><br />A practical menu and ordering interface that staff can maintain.", "more.cafeUsage": "<strong>Publicly available</strong> for price review and contacting the café.",
    "about.label": "About me", "about.title": "From repeated questions to reusable tools.", "about.p1": "I am a working student in a data/business/IT-related role and a mathematics student in Germany. My projects usually start with scattered files, repeated manual work, and business questions that need structure.", "about.p2": "I focus on building understandable dashboards, practical interfaces, and analysis workflows that are useful for non-technical users — not just technically correct.",
    "stack.programming": "Programming", "stack.automation": "Automation", "career.dmTime": "Oct 2024 — present", "career.dmRole": "Data Analyst · Working Student", "career.flinkTime": "Oct 2023 — Sep 2024", "career.flinkRole": "Operations Associate → Operational Manager",
    "independent.label": "Built independently", "independent.title": "Projects I’m proud of.", "independent.paws": "Adoption website for Georgian dogs", "independent.flights": "My personal flight and travel history", "independent.manya": "Free mental-health articles in Russian", "independent.visit": "Visit project ↗",
    "cv.title": "The serious PDF version.", "cv.copy": "This website gives a visual overview of how I think and build. The CV contains the structured timeline, education, work experience, and skills.", "cv.button": "Open CV ↗",
    "modal.kicker": "Case study", "modal.note": "Portfolio case study recreated with anonymized data.", "modal.context": "Context", "modal.contribution": "My contribution", "modal.tools": "Tools / skills", "modal.outcome": "Outcome"
  },
  de: {
    "nav.about": "Über mich", "nav.projects": "Projekte", "nav.skills": "Kenntnisse", "nav.contact": "Kontakt",
    "hero.tagline": "Ich verwandle unübersichtliche Daten in klare Dashboards und nützliche Werkzeuge.", "hero.projects": "Projekte ansehen", "hero.cv": "Lebenslauf öffnen", "hero.contact": "Kontakt",
    "featured.label": "Ausgewähltes Projekt", "featured.title": "Dashboard zur Layout-Wirkung", "featured.copy": "Komplett von Grund auf konzipiert und umgesetzt – von der ursprünglichen Idee und KPI-Logik bis zum fertigen Dashboard.", "featured.usage": "<strong>30 Personen</strong> aus Sortiment Begleitung, Space Planning und Beratungsservice nutzen es wöchentlich.",
    "more.label": "Weitere Projekte", "more.assortment": "<strong>Sortiments- und Produktanalyse.</strong><br />Produktbewegungen als schneller, visueller Prüfprozess.", "more.assortmentUsage": "<strong>Rund 20 Personen</strong> aus Sortiment Begleitung nutzen es monatlich.", "more.cafe": "<strong>Website für einen lokalen Betrieb.</strong><br />Eine praktische Menü- und Bestelloberfläche, die das Personal selbst pflegen kann.", "more.cafeUsage": "<strong>Öffentlich verfügbar</strong> zur Preisübersicht und Kontaktaufnahme mit dem Café.",
    "about.label": "Über mich", "about.title": "Von wiederkehrenden Fragen zu wiederverwendbaren Werkzeugen.", "about.p1": "Ich bin Werkstudent in einer daten-, business- und IT-nahen Rolle und studiere Mathematik in Deutschland. Meine Projekte beginnen meist mit verstreuten Dateien, wiederholter manueller Arbeit und Geschäftsfragen, die Struktur brauchen.", "about.p2": "Mein Fokus liegt auf verständlichen Dashboards, praktischen Oberflächen und Analyseprozessen, die auch für nichttechnische Nutzer hilfreich sind – nicht nur technisch korrekt.",
    "stack.programming": "Programmierung", "stack.automation": "Automatisierung", "career.dmTime": "Okt. 2024 — heute", "career.dmRole": "Data Analyst · Werkstudent", "career.flinkTime": "Okt. 2023 — Sep. 2024", "career.flinkRole": "Operations Associate → Operational Manager",
    "independent.label": "Eigenständig entwickelt", "independent.title": "Projekte, auf die ich stolz bin.", "independent.paws": "Adoptionswebsite für georgische Hunde", "independent.flights": "Meine persönliche Flug- und Reisehistorie", "independent.manya": "Kostenlose Artikel über psychische Gesundheit auf Russisch", "independent.visit": "Projekt besuchen ↗",
    "cv.title": "Die ausführliche PDF-Version.", "cv.copy": "Diese Website zeigt visuell, wie ich denke und arbeite. Der Lebenslauf enthält den strukturierten Werdegang, Ausbildung, Berufserfahrung und Kenntnisse.", "cv.button": "Lebenslauf öffnen ↗",
    "modal.kicker": "Fallstudie", "modal.note": "Für das Portfolio nachgebildete Fallstudie mit anonymisierten Daten.", "modal.context": "Kontext", "modal.contribution": "Mein Beitrag", "modal.tools": "Werkzeuge / Kenntnisse", "modal.outcome": "Ergebnis"
  }
};

let currentLanguage = localStorage.getItem("portfolio-language") || "en";

const modal = document.getElementById("project-modal");
const title = document.getElementById("modal-title");
const context = document.getElementById("modal-context");
const contribution = document.getElementById("modal-contribution");
const tools = document.getElementById("modal-tools");
const outcome = document.getElementById("modal-outcome");
const modalImage = document.getElementById("modal-image");
const modalImageCaption = document.getElementById("modal-image-caption");
const modalCard = document.querySelector(".modal-card");
const languageToggle = document.querySelector(".language-toggle");
const projectOrder = Object.keys(projects);
let currentProjectKey = projectOrder[0];

function openProject(key) {
  const project = currentLanguage === "de" ? { ...projects[key], ...projectsDe[key] } : projects[key];
  if (!project) return;
  currentProjectKey = key;
  title.textContent = project.title;
  modalImage.src = project.image;
  modalImage.alt = project.imageAlt;
  modalImageCaption.textContent = project.imageCaption;
  context.textContent = project.context;
  contribution.textContent = project.contribution;
  tools.textContent = project.tools;
  outcome.textContent = project.outcome;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modalCard.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "de" ? "Pavel Polishchuk — Datenportfolio" : "Pavel Polishchuk — Data Portfolio";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const value = translations[language][element.dataset.i18nHtml];
    if (value) element.innerHTML = value;
  });
  languageToggle.querySelectorAll("span").forEach(element => {
    element.classList.toggle("is-active", element.textContent.toLowerCase() === language);
  });
  languageToggle.setAttribute("aria-pressed", String(language === "de"));
  languageToggle.setAttribute("aria-label", language === "de" ? "Sprache zu Englisch wechseln" : "Switch language to German");
  localStorage.setItem("portfolio-language", language);
  if (modal.classList.contains("is-open")) openProject(currentProjectKey);
}

function navigateProject(direction) {
  const currentIndex = projectOrder.indexOf(currentProjectKey);
  const offset = direction === "next" ? 1 : -1;
  const nextIndex = (currentIndex + offset + projectOrder.length) % projectOrder.length;
  openProject(projectOrder[nextIndex]);
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.querySelectorAll("[data-project-nav]").forEach(button => {
  button.addEventListener("click", () => navigateProject(button.dataset.projectNav));
});
languageToggle.addEventListener("click", () => applyLanguage(currentLanguage === "en" ? "de" : "en"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
  if (modal.classList.contains("is-open") && event.key === "ArrowLeft") navigateProject("prev");
  if (modal.classList.contains("is-open") && event.key === "ArrowRight") navigateProject("next");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("in-view");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".block, .detail-panel").forEach(el => observer.observe(el));
applyLanguage(currentLanguage);
