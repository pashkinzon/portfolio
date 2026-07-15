const projects = {
  layout: {
    title: "Layoutbausteine Dynamik Dashboard",
    image: "assets/project-layout-dashboard.png",
    imageAlt: "Recreated layout performance dashboard with KPI cards and charts",
    imageCaption: "Recreated interface · anonymized data",
    context: "I identified the opportunity for a business-facing analytics dashboard that could explain how store layout changes relate to performance before and after a transition. I took it from the initial idea to a complete working product.",
    contribution: "I created the entire solution from zero: concept, data structure, comparison logic, KPI definitions, interface, charts, labels, tooltips, and export-oriented views. Every part of the dashboard—from the analytical model to the user experience—was designed and built by me.",
    tools: "JavaScript, HTML/CSS, dashboard UX, KPI logic, data modeling, sales/category analysis, business communication.",
    outcome: "The finished dashboard turned my original idea into a reusable decision-support tool for non-technical users. Around 30 people across Sortiment Begleitung, Space Planning, and Beratungsservice use it every week.",
  },
  fuks: {
    title: "FUKS Assortment-Shift Dashboard",
    image: "assets/project-fuks-dashboard.png",
    imageAlt: "Assortment analysis dashboard with KPI cards and product gallery",
    imageCaption: "Product movement made visible at a glance",
    context: "An interactive assortment-shift dashboard for understanding which products stayed, were added, were removed, or moved outside a core assortment.",
    contribution: "I built the frontend logic for file upload, filtering, KPI cards, product gallery views, percentage distributions, and a detailed table that turns assortment movement into clear visual signals.",
    tools: "JavaScript, HTML/CSS, Excel/CSV handling, data cleaning, KPI development, product gallery UI, filter logic.",
    outcome: "The dashboard makes assortment changes easier to review and communicate. About 20 people in Sortiment Begleitung use it every month.",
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

const modal = document.getElementById("project-modal");
const title = document.getElementById("modal-title");
const context = document.getElementById("modal-context");
const contribution = document.getElementById("modal-contribution");
const tools = document.getElementById("modal-tools");
const outcome = document.getElementById("modal-outcome");
const modalImage = document.getElementById("modal-image");
const modalImageCaption = document.getElementById("modal-image-caption");
const modalCard = document.querySelector(".modal-card");
const projectOrder = Object.keys(projects);
let currentProjectKey = projectOrder[0];

function openProject(key) {
  const project = projects[key];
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
