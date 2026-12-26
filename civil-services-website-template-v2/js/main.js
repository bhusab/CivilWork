// =========================================================================
// InfraCore Civil v2 — Scroll-Driven Live Design Reel & Animations
// =========================================================================

// 1. Mobile Navigation Toggle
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

// 2. Scroll Progress Bar & Hero Background Parallax
const scrollProgressBar = document.getElementById("scrollProgress");
const heroBgLayer = document.querySelector(".hero-bg-layer");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  if (scrollProgressBar) {
    scrollProgressBar.style.width = `${pct}%`;
  }
  if (heroBgLayer && scrollTop < window.innerHeight * 1.2) {
    heroBgLayer.style.transform = `translateY(${scrollTop * 0.18}px) scale(1.03)`;
  }
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// 3. Scroll-Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// 4. Animated Stat Counters
const counterEls = document.querySelectorAll("[data-counter]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      const suffix = el.dataset.suffix || "";
      const duration = 1300;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);
counterEls.forEach((el) => counterObserver.observe(el));

// 5. LIVE SCROLL-DRIVEN DESIGN REEL (Canvas Scrubber — plays like a video as you scroll)
const canvas = document.getElementById("liveDesignCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const storyTrack = document.getElementById("scrollStoryTrack");
const timelineFill = document.getElementById("timelineFill");
const hudPhaseLabel = document.getElementById("hudPhaseLabel");
const hudProgressLabel = document.getElementById("hudProgressLabel");
const phaseCards = document.querySelectorAll(".story-phase-card");

let targetScrollProgress = 0;
let currentProgress = 0;

function computeStoryProgress() {
  if (!storyTrack) return 0;
  // On mobile/tablet where sticky is disabled, auto-loop gently
  if (window.innerWidth <= 960) {
    return (performance.now() * 0.00009) % 1;
  }
  const rect = storyTrack.getBoundingClientRect();
  const maxScroll = storyTrack.offsetHeight - window.innerHeight;
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, -rect.top / maxScroll));
}

function drawGrid(w, h, alpha) {
  ctx.save();
  ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * alpha})`;
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPartialPoly(points, t, strokeStyle, lineWidth, fillStyle) {
  if (t <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  const totalSegs = points.length - 1;
  const scaled = t * totalSegs;
  for (let i = 0; i < totalSegs; i++) {
    if (scaled >= i + 1) {
      ctx.lineTo(points[i + 1][0], points[i + 1][1]);
    } else if (scaled > i) {
      const f = scaled - i;
      const x = points[i][0] + (points[i + 1][0] - points[i][0]) * f;
      const y = points[i][1] + (points[i + 1][1] - points[i][1]) * f;
      ctx.lineTo(x, y);
    }
  }
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  if (t >= 0.99 && fillStyle) {
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  ctx.restore();
}

function renderLiveDesignFrame(p) {
  if (!ctx || !canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Background wash
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#081224");
  grad.addColorStop(1, "#0d1b33");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  drawGrid(w, h, 1);

  // Phase timings:
  // 0.00 - 0.28 : 2D Blueprint CAD Drawing
  // 0.28 - 0.56 : 3D Extrusion & BIM Massing
  // 0.56 - 0.80 : Factory PEB Steel & Civil Work
  // 0.80 - 1.00 : Drone Mapping Scan & 4K Reel Capture
  const t2D = Math.max(0, Math.min(1, p / 0.28));
  const t3D = Math.max(0, Math.min(1, (p - 0.28) / 0.28));
  const tFac = Math.max(0, Math.min(1, (p - 0.56) / 0.24));
  const tDrone = Math.max(0, Math.min(1, (p - 0.80) / 0.20));

  // Determine active stage label
  let activeIdx = 0;
  let stageText = "PHASE 01 • 2D CAD BLUEPRINT DRAFTING";
  if (p >= 0.80) {
    activeIdx = 3;
    stageText = "PHASE 04 • DRONE MAPPING & 4K VIDEO";
  } else if (p >= 0.56) {
    activeIdx = 2;
    stageText = "PHASE 03 • PEB FACTORY & CIVIL SETUP";
  } else if (p >= 0.28) {
    activeIdx = 1;
    stageText = "PHASE 02 • 3D BIM EXTRUSION & MODEL";
  }

  phaseCards.forEach((card, i) => card.classList.toggle("active", i === activeIdx));
  if (hudPhaseLabel) hudPhaseLabel.textContent = stageText;
  if (hudProgressLabel) hudProgressLabel.textContent = `${Math.round(p * 100)}%`;
  if (timelineFill) timelineFill.style.width = `${p * 100}%`;

  // --- Draw Stage 1: Isometric Ground Slab & 2D Floor Lines ---
  const baseSlab = [[320, 340], [560, 235], [320, 130], [80, 235], [320, 340]];
  drawPartialPoly(baseSlab, t2D, "#38bdf8", 2.2, "rgba(14, 165, 233, 0.12)");

  // Interior CAD Partition Lines
  if (t2D > 0.35) {
    const pSub = Math.min(1, (t2D - 0.35) / 0.65);
    ctx.save();
    ctx.strokeStyle = "#fbbf24";
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(200, 182);
    ctx.lineTo(200 + (440 - 200) * pSub, 182 + (288 - 182) * pSub);
    ctx.moveTo(440, 182);
    ctx.lineTo(440 - (440 - 200) * pSub, 182 + (288 - 182) * pSub);
    ctx.stroke();
    ctx.restore();
  }

  // --- Draw Stage 2: 3D Extruded Building Rising from Slab ---
  if (t3D > 0) {
    const lift = 95 * (1 - Math.pow(1 - t3D, 3));
    const leftWall = [[145, 235], [275, 292], [275, 292 - lift], [145, 235 - lift], [145, 235]];
    const rightWall = [[275, 292], [385, 244], [385, 244 - lift], [275, 292 - lift], [275, 292]];
    const roof = [[145, 235 - lift], [255, 187 - lift], [385, 244 - lift], [275, 292 - lift], [145, 235 - lift]];

    drawPartialPoly(leftWall, 1, "#e2e8f0", 1.8, "rgba(30, 41, 59, 0.9)");
    drawPartialPoly(rightWall, 1, "#38bdf8", 1.8, "rgba(15, 23, 42, 0.92)");
    drawPartialPoly(roof, 1, "#f59e0b", 1.8, "rgba(71, 85, 105, 0.85)");

    // Glass floor bands
    if (t3D > 0.45) {
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
      ctx.lineWidth = 1.6;
      for (let i = 1; i <= 3; i++) {
        const yOff = (lift * i) / 4;
        ctx.beginPath();
        ctx.moveTo(286, 287 - yOff);
        ctx.lineTo(374, 248 - yOff);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // --- Draw Stage 3: PEB Industrial Factory Shed & Foundation Pedestals ---
  if (tFac > 0) {
    const fLift = 72 * (1 - Math.pow(1 - tFac, 3));
    const fFront = [[355, 210], [490, 268], [490, 268 - fLift], [355, 210 - fLift], [355, 210]];
    const fSide = [[490, 268], [555, 238], [555, 238 - fLift], [490, 268 - fLift], [490, 268]];
    const ridgeY = 238 - fLift - 26 * tFac;

    drawPartialPoly(fFront, 1, "#94a3b8", 1.6, "rgba(51, 65, 85, 0.9)");
    drawPartialPoly(fSide, 1, "#f59e0b", 1.8, "rgba(15, 23, 42, 0.92)");

    // Gable Roof
    ctx.save();
    ctx.fillStyle = "rgba(71, 85, 105, 0.88)";
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(355, 210 - fLift);
    ctx.lineTo(420, ridgeY);
    ctx.lineTo(555, 238 - fLift);
    ctx.lineTo(490, 268 - fLift);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // --- Draw Stage 4: RTK Drone Flight Path, Scan Cone & Contour Rings ---
  if (tDrone > 0) {
    const droneX = 110 + 420 * tDrone;
    const droneY = 72 - Math.sin(tDrone * Math.PI) * 24;

    // Flight path dashed arc
    ctx.save();
    ctx.strokeStyle = "#38bdf8";
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(110, 72);
    ctx.quadraticCurveTo(320, 22, 530, 72);
    ctx.stroke();
    ctx.restore();

    // Scan cone sweeping over the building
    ctx.save();
    const coneGrad = ctx.createLinearGradient(droneX, droneY, droneX, 300);
    coneGrad.addColorStop(0, "rgba(56, 189, 248, 0.32)");
    coneGrad.addColorStop(1, "rgba(16, 185, 129, 0.04)");
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(droneX, droneY);
    ctx.lineTo(droneX - 85, 295);
    ctx.lineTo(droneX + 85, 295);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Drone body icon
    ctx.save();
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(droneX, droneY, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.ellipse(droneX - 24, droneY - 6, 10, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(droneX + 24, droneY - 6, 10, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Emerald contour rings on slab
    ctx.save();
    ctx.strokeStyle = `rgba(16, 185, 129, ${0.55 * tDrone})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(320, 250, 220 * tDrone, 88 * tDrone, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Bottom coordinate readout
  ctx.save();
  ctx.fillStyle = "rgba(148, 163, 184, 0.78)";
  ctx.font = "11px monospace";
  ctx.fillText(`SCROLL FRAME: ${Math.round(p * 120)} / 120  •  ELEV: +${(p * 18.5).toFixed(1)}m`, 18, h - 14);
  ctx.restore();
}

function animationLoop() {
  targetScrollProgress = computeStoryProgress();
  currentProgress += (targetScrollProgress - currentProgress) * 0.14;
  renderLiveDesignFrame(currentProgress);
  requestAnimationFrame(animationLoop);
}
if (ctx) animationLoop();

// 6. Sample Demo Projects Data (for Modal Details)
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
    document.getElementById("modalDeliverables").innerHTML = data.deliverables
      .map((item) => `<li>${item}</li>`)
      .join("");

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

// Quote Request Form (Demo)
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
