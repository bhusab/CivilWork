// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Sample Demo Projects Data (for Modal Details)
const projectDetails = {
  "cad-residency": {
    title: "Modern Residential 2D Working Plan",
    category: "2D Design & CAD",
    image: "assets/images/project-2d-cad.svg",
    location: "Demo Plot — 40 × 60 ft",
    area: "2,400 sq. ft.",
    timeline: "10 Days",
    summary:
      "Complete 2D architectural floor plans, column centerline layouts, foundation drawings, electrical/plumbing schedules, and municipal submission sheets ready for site execution.",
    deliverables: ["Architectural Floor Plans", "Column & Footing Layout", "MEP Schematic Drawings", "AutoCAD DWG + PDF Set"]
  },
  "villa-3d": {
    title: "Contemporary Duplex Villa 3D & BIM",
    category: "3D Design & Visualization",
    image: "assets/images/project-3d-villa.svg",
    location: "Demo Site — Sector 4",
    area: "3,850 sq. ft.",
    timeline: "2 Weeks",
    summary:
      "Photorealistic exterior 3D elevations, daylight study, landscaping concepts, and clash-free BIM massing model prepared to help clients visualize finishes before construction begins.",
    deliverables: ["4K Exterior Renders", "Night Lighting Views", "BIM 3D Massing File", "Material & Facade Palette"]
  },
  "peb-factory": {
    title: "Industrial PEB Factory & Civil Setup",
    category: "Factory Setup & Civil Work",
    image: "assets/images/project-factory.svg",
    location: "Demo Industrial Estate",
    area: "45,000 sq. ft.",
    timeline: "14 Weeks",
    summary:
      "Turnkey civil engineering for a manufacturing facility including site grading, heavy-duty RCC flooring, pedestal foundations, PEB shed erection coordination, storm drains, and compound wall.",
    deliverables: ["Soil & Foundation Design", "Heavy-Duty Tremix Flooring", "Utility & Drainage Layout", "PEB Anchor Bolt Drawings"]
  },
  "drone-survey": {
    title: "25-Acre Industrial Land Drone Mapping",
    category: "Site & Drone Mapping",
    image: "assets/images/project-drone-map.svg",
    location: "Demo Greenfield Parcel",
    area: "25 Acres",
    timeline: "3 Days",
    summary:
      "RTK-assisted drone photogrammetry survey delivering geo-referenced orthomosaic imagery, 0.5m contour maps, digital elevation models (DEM), and cut-and-fill volume calculations.",
    deliverables: ["Geo-Referenced Orthomosaic", "0.5m Contour Map (DWG)", "Cut & Fill Volume Report", "DEM / DSM Elevation Files"]
  },
  "site-video": {
    title: "Commercial Build 4K Drone & Timelapse Reel",
    category: "Site Videography",
    image: "assets/images/project-videography.svg",
    location: "Demo Highway Corridor",
    area: "1.2 Acres",
    timeline: "Monthly Retainer",
    summary:
      "Periodic 4K aerial flythroughs, ground progress walkthroughs, and edited stakeholder showcase videos capturing excavation, slab casting, facade work, and handover milestones.",
    deliverables: ["4K Aerial Flythroughs", "Progress Comparison Clips", "Branded Color-Graded Reel", "Social & Investor Cuts"]
  },
  "commercial-complex": {
    title: "G+5 Commercial Complex Structural Plan",
    category: "2D Design & CAD",
    image: "assets/images/project-commercial.svg",
    location: "Demo Business District",
    area: "28,000 sq. ft.",
    timeline: "4 Weeks",
    summary:
      "Full structural analysis, reinforcement detailing (BBS), beam-column framing drawings, and facade elevation coordination for a multi-storey commercial office and retail building.",
    deliverables: ["RCC Structural Drawings", "Bar Bending Schedule", "Elevation & Section Details", "BOQ Quantity Take-Off"]
  }
};

// Project Category Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cat = card.dataset.category;
      card.style.display = filter === "all" || cat === filter ? "flex" : "none";
    });
  });
});

// Project Detail Modal
const modalBackdrop = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll("[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const data = projectDetails[trigger.dataset.project];
    if (!data) return;

    document.getElementById("modalImage").src = data.image;
    document.getElementById("modalImage").alt = data.title;
    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalLocation").textContent = data.location;
    document.getElementById("modalArea").textContent = data.area;
    document.getElementById("modalTimeline").textContent = data.timeline;

    const listEl = document.getElementById("modalDeliverables");
    listEl.innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join("");

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modalBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Drone Mapping & Videography Tabs
const mediaTabs = document.querySelectorAll(".media-tab");
const mediaPanels = document.querySelectorAll(".media-panel");

mediaTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    mediaTabs.forEach((t) => t.classList.remove("active"));
    mediaPanels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const target = document.getElementById(tab.dataset.tab);
    if (target) target.classList.add("active");
  });
});

// Quote Request Form (Demo Client-Side Submission)
const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");

if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const service = document.getElementById("serviceSelect").value;

    formStatus.className = "form-status success";
    formStatus.textContent = `Thank you, ${name}! Your demo inquiry for "${service}" has been recorded. Connect this form to Formspree, EmailJS, or your backend API to receive live submissions.`;
    quoteForm.reset();
  });
}
