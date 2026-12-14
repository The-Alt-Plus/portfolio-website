/* ==========================================================================
   Tomás Mena · Portfolio Interactive Logic
   ON/OFF Mode, Mobile Nav, CV Asset Drawer, Project Spec Modal,
   Catalog Filters, Showcases & Clipboard Copy
   ========================================================================== */

const PROJECT_SPECS = {
  priedemann: {
    eyebrow: '01 // DIGITAL TWIN & PRODUCT OWNERSHIP',
    title: 'Priedemann Digital Twin & Custom AEC Tools',
    meta: '2023–PRESENT  |  BERLIN, GERMANY  |  PRODUCT OWNER & SENIOR PM 3D',
    thesis: 'Connecting Agile software product ownership and parametric façade engineering inside Digital Twin environments.',
    problem: 'Complex commercial building envelopes suffer from fragmented CAD/BIM handoffs between engineering teams and custom software developers.',
    system: 'Defined computational design strategies, structured 3D Digital Twin data pipelines, and Agile development workflows for proprietary parametric construction tools.',
    output: 'Cross-functional automation workflows accelerating 3D façade construction modeling and engineering execution.',
    stack: ['Python', 'Rhino / Grasshopper', 'Digital Twin Data', 'Agile PO', 'BIM Automation']
  },
  kula: {
    eyebrow: '02 // BIM INTEROPERABILITY & PANELIZATION',
    title: 'Kula Tower, Belgrade',
    meta: 'SCHUECO INTERNATIONAL  |  BELGRADE  |  COMPUTATIONAL GEOMETRY',
    thesis: 'Automated Revit-to-Grasshopper coordinate interoperability and double-curved high-rise panelization rationalization.',
    problem: 'Double-curved tower geometry created thousands of non-planar façade panels exceeding manufacturing tolerances and breaking BIM coordination.',
    system: 'Built bidirectional Revit–Grasshopper coordinate links paired with custom geometric measurement and planarization rationalization algorithms.',
    output: 'Verified constructible panel geometry with automated deviation tracking feeding directly into fabrication schedules.',
    stack: ['Rhino', 'Grasshopper', 'Revit', 'Python', 'Surface Rationalization']
  },
  cliphut: {
    eyebrow: '03 // DIGITAL PREFABRICATION & TIMBER JOINERY',
    title: 'ClipHut: Decentralized Parametric Building System',
    meta: 'TH-OWL / METSÄWOOD AWARD  |  NIEHEIM, GERMANY  |  1:1 PROTOTYPE',
    thesis: 'Open-source tool-less timber construction system driven by Karamba3D FEA limits, automated 84-sheet CNC nesting, and web configurator architecture.',
    problem: 'Conventional timber prefabrication relies on proprietary hardware, manual detailing, and centralized supply chains.',
    system: 'Engineered a parametric Grasshopper + Karamba3D structural simulation pipeline outputting automated 2D CNC nesting sheets and assembly manuals.',
    output: '0.59mm max displacement, 100% tool-less 1:1 physical prototype, 84 automated CNC sheets, and Metsäwood Open Source Wood Award recognition.',
    stack: ['Grasshopper', 'Karamba3D FEA', 'CNC Nesting', 'Web Configurator', 'Timber Joinery']
  },
  grid2: {
    eyebrow: '04 // MESH RESTRUCTURING & FABRICATION',
    title: 'Grid 2 Shell System · Schueco Welcome Forum',
    meta: 'SCHUECO INTERNATIONAL  |  BIELEFELD  |  PYTHON & RHINO',
    thesis: 'Custom Python pipeline transforming unstructured free-form meshes into fabrication-ready façade profiles and cut schedules.',
    problem: 'Free-form grid-shell geometries require exact node orientations, profile alignments, and unique angle cuts that are error-prone to model manually.',
    system: 'Developed a custom Python workflow to restructure unstructured meshes, place structural façade profiles, and compute fabrication cut angles.',
    output: 'Automated fabrication numbering and cut-angle data delivered directly to metal fabricators.',
    stack: ['Python', 'Rhino', 'Grasshopper', 'Mesh Topology', 'Fabrication Automation']
  },
  terrarium: {
    eyebrow: '05 // RETAKE/REUSE · WINTER PUBLIC SPACE & IOT TWIN',
    title: 'Winter Garden · Terrarium',
    meta: 'UMARTS / UMEÅ UNIVERSITY  |  DECEMBER 2022  |  COORDINATOR: MARIA LUNA NOBILE · LEAD: ALEJANDRO HAIEK COLL · TECH ADVISOR: TOMAS MENA',
    thesis: 'Part of the UmArts Small Visionary Project "Retake/Reuse: experiments to reactivate public spaces", investigating how urban winter gardens create social and ecological activity in Nordic cities through a full-scale prototype and live O₂ Digital Twin.',
    problem: 'Winter climates leave northern public courtyards underused while architectural prototypes rarely connect to real-time microclimatic and biological telemetry.',
    system: 'Installed as a pneumatic dome between Bildmuseet and Konsthögskolan (Umeå Arts Campus, Dec 3, 2022) with stepped Euro-pallet seating and micro-terrariums, connected to a live O₂ sensor-to-WebSocket pipeline streaming telemetry directly into Grasshopper (UMA + Circolo Scandinavo + Umeå Informatics UX Lab + Environmental Sciences).',
    output: 'Exhibited at Umeå Arts Campus after a public roundtable at UMA, combining participatory Nordic public space reactivation with live physical-to-digital environmental sensing.',
    stack: ['UmArts / UMA', 'Participatory Public Space', 'O₂ IoT / WebSockets', 'Grasshopper Digital Twin', 'Pneumatic Prototype']
  },
  rematerializing: {
    eyebrow: '06 // CIRCULAR DIGITAL TWINS',
    title: 'ReMaterializing Data · Circular Material Archives',
    meta: 'ÉCOLE SPÉCIALE D\'ARCHITECTURE  |  PARIS, NOV 2025  |  MASTER CLASS',
    thesis: 'Digitizing discarded building materials via 3D scanning into computational design assets for circular architecture.',
    problem: 'Reclaimed architectural materials are irregular and uncatalogued, preventing computational designers from integrating them into parametric assemblies.',
    system: 'Led a master-class pipeline converting 3D-scanned discarded matter into structured, queryable parametric assets for generative reuse.',
    output: 'Reusable circular-design Digital Twin workflow connecting physical material recovery with algorithmic aggregation.',
    stack: ['3D Scanning', 'Digital Twin', 'Circular Design', 'Grasshopper', 'Computational Assets']
  },
  liminal: {
    eyebrow: '07 // TRANSBORDER PAVILION & ECOLOGIES OF AFTERMATH',
    title: 'Liminal Phantoms · North Pole (The Rebirth of a Landscape)',
    meta: '24TH TRIENNALE DI MILANO · INEQUALITIES (MAY 13 – NOV 9, 2025)  |  TRANSBORDER PAVILION / LABORATORY OF INTERSECTIONAL ECOLOGIES',
    thesis: 'Installed inside the 24th Triennale di Milano ("North Pole: Liminal Phantoms: The rebirth of a landscape"): after clearcuts scar polar terrain, pioneer species colonize stones as islands of survival, tracing ecological recovery across deep timescales beyond political borders.',
    problem: 'Manmade clearcuts inflict abrupt ecological extermination across polar landscapes, while conventional representation separates borders and statistics from the non-anthropocentric temporalities through which injured ecosystems regenerate.',
    system: 'Paired 3D-scanned rock and pioneer flora specimens with computational colonization and moisture-succession simulations, dual-projector wireframes, suspended 4-channel spatial audio, and mixed-reality XR avatars.',
    output: 'International Transborder Pavilion exhibition designed by Alejandro Haiek Coll / Laboratory of Intersectional Ecologies (Umeå University School of Architecture), supported by Arctic Research Center, UmArts Research Center & Circolo Scandinavo, with Tomás Mena on the research team.',
    stack: ['Pioneer Succession', 'Islands of Survival', '3D Scanning', 'Behavioral Growth', 'Mixed Reality XR', 'Triennale Milano']
  },
  trades: {
    eyebrow: '07B // BIENNALE EXHIBITIONS & GIS FABRICATION',
    title: 'Trades of Cultural Capital',
    meta: 'CARACAS PAVILION // FAVARA & VENICE BIENNALE 2021  |  LAB.PRO.FAB',
    thesis: 'Multi-scalar spatial exhibition by Alejandro Haiek in collaboration with Luis Pimentel and Xenia Adjoubei (Computational Design: Tomás Mena), linking Favara Countless Cities Biennial and the Venice Biennale Off-Site Pavilion.',
    problem: 'Converting territorial GIS datasets, Tiuna el Fuerte grassroots urbanism, and cultural narratives into tactile architectural exhibition artifacts.',
    system: 'Combined multi-scalar GIS mesh reconstruction, algorithmic surface rationalization, CNC milling, and audio-visual exhibition storytelling.',
    output: 'Exhibited at the Favara Countless Cities Biennial and Venice Biennale of Architecture Off-Site Pavilion (2021).',
    stack: ['GIS Mesh Modeling', 'Rationalization', 'CNC Sculpting', 'Computational Design', 'Lab.Pro.Fab']
  },
  vilnius: {
    eyebrow: '08 // FORM-FINDING & ACOUSTIC ENVELOPE',
    title: 'Vilnius Concert Hall',
    meta: 'COMPETITION · LITHUANIA  |  COLLABORATION: KHRISTIAN CEBALLOS, GUERIN&PEDROZA & ANDREINA BELFORT  |  ROOF–FAÇADE: TOMÁS MENA',
    thesis: 'Proposal for the Vilnius Concert Hall competition (1,600- and 500-seat halls) shaping a mixed timber-and-metal acoustic envelope via Dynamic Relaxation algorithms to maximize natural light while minimizing footprint and energy consumption.',
    problem: 'Large-span cultural envelopes require simultaneous structural efficiency, acoustic clarity, and daylight permeability across two auditorium scales.',
    system: 'Implemented Dynamic Relaxation (DR) form-finding pipelines in Grasshopper to generate and rationalize a readable timber-metal roof-façade shell.',
    output: 'Structurally rationalized competition envelope combining structural economy, daylight filtering, and spatial clarity.',
    stack: ['Dynamic Relaxation', 'Grasshopper', 'Timber–Metal Shell', 'Acoustic Envelope']
  },
  puercoespin: {
    eyebrow: 'THE ALT+ // ART + COMPUTATION & FEA SCALING',
    title: 'Puercoespín · KuZo Architectural Scale Study',
    meta: 'WITH KUZO (ZOLTAN KUNCKEL)  |  SERIE A-TIRAS (2015) → ARCHITECTURAL SCALE (2019–2020)  |  RHINO · GRASSHOPPER · KARAMBA3D',
    thesis: 'Scaling Berlin-based Venezuelan-Hungarian-German artist Zoltan Kunckel’s (KuZo) waterjet-cut, hand-bent 1.5 mm stainless-steel sculpture (23 × 23.8 × 33 cm) into a ~2.58 × 1.51 m architectural display structure.',
    problem: 'KuZo’s Serie A-tiras sculptures come from cold-bending nested cuts out of a single flat stainless-steel sheet; their tensioned equilibrium and structural stress behavior cannot be scaled 10× directly without algorithmic modeling and finite-element validation.',
    system: 'Programmed a custom Rhino + Grasshopper morphogenesis algorithm approximating the artist’s sheet-strip bending technique from the flat triangular V-cut pattern, then analyzed the scaled shell in Karamba3D for nodal displacement (2.02 cm max) and material stress distribution.',
    output: 'Full parametric reconstruction and Karamba3D FEA structural envelope connecting KuZo’s studio metalwork with constructible architectural-scale fabrication.',
    stack: ['Rhino / Grasshopper', 'Karamba3D FEA', 'Algorithmic Morphogenesis', 'Sheet-Metal Bending', 'KuZo Collaboration']
  },
  ai_landscapes: {
    eyebrow: '09 // AI & DESIGN RESEARCH',
    title: 'Experimental Landscapes: AI & Future of Design',
    meta: 'UNIV. OF ARIZONA (APR 2025)  |  DIGITALFUTURES (JUL 2024)',
    thesis: 'Multi-agent systems and generative AI workflows spanning urban intelligence and material logic.',
    problem: 'Emerging AI tools in architecture often stay disconnected from rigorous geometric, structural, and multi-scalar computational workflows.',
    system: 'Presented research lectures and international workshops combining agent-based modeling, generative AI, and architectural computation.',
    output: 'Guest Speaker at University of Arizona Urban Futures Symposium (2025) and Workshop Instructor at DigitalFUTURES International (2024).',
    stack: ['Generative AI', 'Multi-Agent Systems', 'Research', 'Computational Pedagogy']
  },
  sonic_object: {
    eyebrow: 'THE ALT+ // ART + COMPUTATION',
    title: 'Ring of Sound · Berlin 01',
    meta: 'THE ALT PLUS  |  WEARABLE SONIC OBJECT  |  PROTOTYPE SERIES',
    thesis: 'A wearable object shaped from urban sound recordings, turning the acoustic character of a place in Berlin into a physical ring linked to its audio.',
    problem: 'Urban soundscapes are ephemeral and hard to revisit without scrolling through phone recordings or screen-based archives.',
    system: 'Maps field-recorded frequency channels onto a parametric SubD MultiPipe mesh in Grasshopper, producing a custom 3D-printed metal ring paired with an engraved QR audio link.',
    output: '3D-printed SLA resin and titanium ring prototypes paired with playable spatial soundscapes via QR scan and a dual-viewport 3D/AR web visualizer.',
    stack: ['Sonic Archive', 'Wearable Geometry', 'Grasshopper SubD', 'Titanium 3D Print', 'Art + Computation']
  },
  teaching: {
    eyebrow: 'THE ALT+ // INTERNATIONAL PEDAGOGY',
    title: 'Master Studios & Computational Teaching',
    meta: 'UMEÅ UNIV. (2022–PRESENT)  |  IAAC BARCELONA  |  ESA PARIS',
    thesis: 'Teaching collaborative computational workflows, data visualization, circular digital twins, and experimental design methodologies.',
    problem: 'Design education often separates computational scripting from material experimentation, ecology, and spatial storytelling.',
    system: 'Developed studio curricula and intensive master classes integrating Grasshopper, data visualization, 3D scanning, and collaborative workflows.',
    output: 'Ongoing Guest Lecturer at Umeå University Master in Architecture Studio, plus courses & master classes in Paris, Barcelona, and Arizona.',
    stack: ['Umeå University', 'IAAC Barcelona', 'ESA Paris', 'Computational Pedagogy', 'Data Visualization']
  },
  tokyo_workshop: {
    eyebrow: 'THE ALT+ // WORKSHOP & SOUND TOPOLOGY',
    title: 'City Intelligence Tokyo · Acoustic & Artifact Workshop',
    meta: 'TOKYO  |  URBAN ACOUSTIC TOPOLOGY & PARAMETRIC ARTIFACTS',
    thesis: 'Converting urban field recordings and AI-synthesized Tokyo soundscapes into 3D acoustic topologies and digitally fabricated parametric ring artifacts.',
    problem: 'Urban soundscapes are ephemeral and rarely captured as spatial, tactile objects that connect acoustic sensing with physical craft.',
    system: 'Participants capture spatial audio streams (Ableton Push & AI synthesis), map acoustic nodes onto 3D urban terrain meshes, and generate parametric wearable artifacts viewable in a dual-viewport 3D/AR web visualizer.',
    output: 'Interactive Dual-Viewport 3D Acoustic & Ring Visualizer (ring-visualizer.html) paired with digitally fabricated physical ring artifacts.',
    stack: ['Urban Acoustics', 'Parametric Design', 'Digital Fabrication', '3D Web / AR', 'Ableton & AI Sound']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initFeaturedOverlay();
  initThemeToggle();
  initMobileMenu();
  initAdaptiveHero();
  initCvDrawer();
  initCarousels();
  initProjectModal();
  initCatalogFilters();
  initCopyEmail();
  initBackToTop();
  initParametricCanvas();
  initEchoCanvas();
  initSectionDropdownLinks();
  initRingShowcase();
});

/* 0. Featured Ring Video Overlay on Page Load (alt-plus.html) */
function initFeaturedOverlay() {
  const overlay = document.getElementById('featuredOverlay');
  if (!overlay) return;

  const video = document.getElementById('featuredRingVideo');
  const closeBtn = document.getElementById('closeFeaturedOverlay');
  const openProjectBtn = document.getElementById('featuredOpenProject');

  const closeOverlay = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-featured-overlay');
    if (video && typeof video.pause === 'function') video.pause();
  };

  const skipHashes = new Set(['#categories', '#practice', '#objects', '#architecture']);
  if (skipHashes.has(window.location.hash)) {
    closeOverlay();
  } else {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-featured-overlay');
    if (video && typeof video.play === 'function') {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeOverlay);

  if (openProjectBtn) {
    openProjectBtn.addEventListener('click', () => {
      closeOverlay();
      const objectsSection = document.getElementById('objects');
      if (objectsSection) {
        const sectionDropdown = objectsSection.querySelector(':scope > details.section-dropdown');
        if (sectionDropdown) sectionDropdown.open = true;
        const ringDropdown = objectsSection.querySelector('details.entry-dropdown');
        if (ringDropdown) ringDropdown.open = true;
      }
    });
  }

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeOverlay();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeOverlay();
    }
  });
}

/* 1. ON/OFF Mode Toggle (Swiss White Document ↔ Dark Mode, and Dark ↔ Light on Alt+) */
function initThemeToggle() {
  const btn = document.getElementById('modeToggle');
  if (!btn) return;
  const labelFor = isToggled => (isToggled ? 'MODE: LIGHT' : 'ON / OFF');
  const saved = localStorage.getItem('tm_theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
  }
  btn.textContent = labelFor(document.body.classList.contains('light-mode'));
  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('tm_theme', isLight ? 'light' : 'dark');
    btn.textContent = labelFor(isLight);
  });
}

/* 2. Mobile Navigation Toggle */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('siteNav');
  if (!btn || !nav) return;

  const host = btn.closest('.top-nav, .site-header');
  const setOpen = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (host) host.classList.toggle('menu-open', open);
  };

  btn.addEventListener('click', () => {
    setOpen(!nav.classList.contains('open'));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false);
  });
}

/* 3. Slide-Over CV & Portfolio Asset Drawer */
function initCvDrawer() {
  const triggers = document.querySelectorAll('[data-open-cv]');
  const drawer = document.getElementById('cvDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('closeCvDrawer');
  if (!drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    backdrop.classList.add('open');
  };
  const closeDrawer = () => {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
  };

  triggers.forEach(el => el.addEventListener('click', openDrawer));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });
}

/* 4. Split-Column Carousels */
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(section => {
    const track = section.querySelector('.carousel-track');
    const prevBtn = section.querySelector('[data-prev]');
    const nextBtn = section.querySelector('[data-next]');
    const counter = section.querySelector('[data-counter]');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.project-card'));
    const total = cards.length;

    const updateCounter = () => {
      if (!counter || total === 0) return;
      const cardW = cards[0].offsetWidth + 18;
      const idx = Math.min(total, Math.max(1, Math.round(track.scrollLeft / cardW) + 1));
      counter.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    };

    const scrollByCard = dir => {
      const cardW = cards[0] ? cards[0].offsetWidth + 18 : 320;
      track.scrollBy({ left: dir * cardW, behavior: 'smooth' });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));
    track.addEventListener('scroll', updateCounter, { passive: true });
    updateCounter();
  });
}

/* 5. Project Spec Modal */
const RING_STORYBOARD = [
  {
    tab: '01',
    caption: '01 // URBAN SOUND CAPTURE',
    svg: `<svg viewBox="0 0 640 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- City block grid -->
      <path d="M40 70 H600 M40 140 H600 M40 210 H600 M140 20 V260 M260 20 V260 M380 20 V260 M500 20 V260" stroke="currentColor" stroke-opacity="0.1"/>
      <!-- Architectural massing footprints -->
      <rect x="76" y="46" width="54" height="80" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <rect x="160" y="90" width="84" height="42" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <rect x="280" y="42" width="80" height="72" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.2"/>
      <rect x="404" y="156" width="78" height="68" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <rect x="520" y="64" width="56" height="106" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <!-- Pulsing GPS acoustic pins -->
      <circle cx="202" cy="111" r="28" stroke="#e1251b" stroke-width="1.2" class="sb-anim-pulse"/>
      <circle cx="202" cy="111" r="14" stroke="#e1251b" stroke-opacity="0.6"/>
      <circle cx="202" cy="111" r="5" fill="#e1251b"/>
      <circle cx="320" cy="78" r="36" stroke="#e1251b" stroke-width="1.2" stroke-dasharray="4 4" class="sb-anim-pulse"/>
      <circle cx="320" cy="78" r="6" fill="#e1251b"/>
      <circle cx="442" cy="190" r="24" stroke="currentColor" stroke-opacity="0.7" class="sb-anim-pulse"/>
      <circle cx="442" cy="190" r="5" fill="#e1251b"/>
      <circle cx="104" cy="196" r="18" stroke="currentColor" stroke-opacity="0.5"/>
      <circle cx="104" cy="196" r="4.5" fill="#e1251b"/>
      <!-- Connecting acoustic path -->
      <path d="M104 196 L202 111 L320 78 L442 190" stroke="#e1251b" stroke-width="1.2" stroke-dasharray="6 6" class="sb-anim-dash"/>
    </svg>`
  },
  {
    tab: '02',
    caption: '02 // AUDIO → MIDI TELEMETRY',
    svg: `<svg viewBox="0 0 640 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Left: 4 Audio Waveforms -->
      <path d="M36 72 Q66 42 96 72 T156 72 T216 72" stroke="#e1251b" stroke-width="1.8"/>
      <path d="M36 120 Q66 96 96 120 T156 120 T216 120" stroke="currentColor" stroke-width="1.3"/>
      <path d="M36 168 Q66 146 96 168 T156 168 T216 168" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2"/>
      <path d="M36 216 Q66 196 96 216 T156 216 T216 216" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.1"/>
      <!-- Center: Signal Routing Matrix -->
      <line x1="226" y1="72" x2="294" y2="140" stroke="#e1251b" stroke-dasharray="5 5" class="sb-anim-dash"/>
      <line x1="226" y1="120" x2="294" y2="140" stroke="currentColor" stroke-opacity="0.6" stroke-dasharray="5 5" class="sb-anim-dash"/>
      <line x1="226" y1="168" x2="294" y2="140" stroke="currentColor" stroke-opacity="0.6" stroke-dasharray="5 5" class="sb-anim-dash"/>
      <line x1="226" y1="216" x2="294" y2="140" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="5 5" class="sb-anim-dash"/>
      <rect x="294" y="100" width="80" height="80" stroke="#e1251b" stroke-width="1.8"/>
      <circle cx="334" cy="140" r="18" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" class="sb-anim-spin"/>
      <circle cx="334" cy="140" r="4.5" fill="#e1251b"/>
      <!-- Right: Quantized MIDI Bar Telemetry -->
      <line x1="374" y1="140" x2="430" y2="140" stroke="#e1251b" stroke-width="1.5" stroke-dasharray="6 4" class="sb-anim-dash"/>
      <rect x="444" y="76" width="14" height="128" fill="#e1251b"/>
      <rect x="472" y="110" width="14" height="94" fill="currentColor" fill-opacity="0.8"/>
      <rect x="500" y="54" width="14" height="150" fill="currentColor" fill-opacity="0.5"/>
      <rect x="528" y="128" width="14" height="76" fill="#e1251b" fill-opacity="0.85"/>
      <rect x="556" y="92" width="14" height="112" fill="currentColor" fill-opacity="0.7"/>
      <rect x="584" y="142" width="14" height="62" fill="currentColor" fill-opacity="0.35"/>
      <line x1="436" y1="204" x2="608" y2="204" stroke="currentColor" stroke-opacity="0.4"/>
    </svg>`
  },
  {
    tab: '03',
    caption: '03 // PARAMETRIC RING MORPHOGENESIS',
    svg: `<svg viewBox="0 0 640 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Polar datum crosshairs -->
      <line x1="320" y1="16" x2="320" y2="264" stroke="currentColor" stroke-opacity="0.14"/>
      <line x1="120" y1="140" x2="520" y2="140" stroke="currentColor" stroke-opacity="0.14"/>
      <!-- Outer wireframe construction rings -->
      <circle cx="320" cy="140" r="106" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 6" class="sb-anim-spin"/>
      <circle cx="320" cy="140" r="84" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>
      <!-- Organic SubD MultiPipe Ring Profile -->
      <path d="M320 62 C368 62, 404 94, 398 140 C392 184, 362 222, 320 218 C276 214, 238 184, 242 140 C246 92, 274 62, 320 62 Z" stroke="#e1251b" stroke-width="2.6"/>
      <path d="M320 78 C356 78, 384 104, 380 140 C376 174, 352 204, 320 200 C288 196, 258 174, 260 140 C262 104, 286 78, 320 78 Z" stroke="currentColor" stroke-width="1.4"/>
      <!-- Control Nodes -->
      <circle cx="320" cy="62" r="5" fill="#e1251b"/>
      <circle cx="398" cy="140" r="5" fill="#e1251b"/>
      <circle cx="320" cy="218" r="5" fill="#e1251b"/>
      <circle cx="242" cy="140" r="5" fill="#e1251b"/>
      <!-- Side radial amplitude vectors -->
      <line x1="110" y1="140" x2="214" y2="140" stroke="#e1251b" stroke-dasharray="4 4" class="sb-anim-dash"/>
      <line x1="426" y1="140" x2="530" y2="140" stroke="#e1251b" stroke-dasharray="4 4" class="sb-anim-dash"/>
      <rect x="86" y="128" width="24" height="24" stroke="currentColor" stroke-opacity="0.6"/>
      <polygon points="554,126 568,154 540,154" fill="#e1251b"/>
    </svg>`
  },
  {
    tab: '04',
    caption: '04 // DESKTOP DUAL-VIEWPORT APP',
    svg: `<svg viewBox="0 0 640 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Minimal Desktop Monitor Bezel & Stand -->
      <rect x="44" y="18" width="552" height="218" rx="4" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5"/>
      <line x1="286" y1="236" x2="274" y2="260" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5"/>
      <line x1="354" y1="236" x2="366" y2="260" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5"/>
      <line x1="246" y1="260" x2="394" y2="260" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.8"/>
      <!-- Left Viewport: Urban Map + Audio Rack + Bezier Wires -->
      <rect x="60" y="34" width="340" height="186" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
      <rect x="74" y="48" width="68" height="100" stroke="currentColor" stroke-opacity="0.35"/>
      <line x1="84" y1="70" x2="132" y2="70" stroke="#e1251b" stroke-width="2"/>
      <line x1="84" y1="96" x2="132" y2="96" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
      <line x1="84" y1="122" x2="132" y2="122" stroke="currentColor" stroke-opacity="0.35" stroke-width="2"/>
      <path d="M142 70 C194 70, 202 108, 254 108" stroke="#e1251b" stroke-width="1.4" stroke-dasharray="6 4" class="sb-anim-dash"/>
      <path d="M142 96 C206 96, 218 156, 304 156" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" stroke-dasharray="5 5" class="sb-anim-dash"/>
      <path d="M142 122 C186 122, 190 182, 232 182" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
      <polygon points="254,86 364,132 284,200 174,154" stroke="currentColor" stroke-opacity="0.32"/>
      <circle cx="254" cy="108" r="5.5" fill="#e1251b"/>
      <circle cx="304" cy="156" r="4.5" fill="#e1251b"/>
      <circle cx="232" cy="182" r="4" fill="currentColor"/>
      <!-- Right Viewport: Ring Artifact -->
      <rect x="414" y="34" width="166" height="186" stroke="#e1251b" stroke-width="1.3"/>
      <circle cx="497" cy="127" r="46" stroke="currentColor" stroke-width="2"/>
      <circle cx="497" cy="127" r="32" stroke="#e1251b" stroke-width="1.5"/>
      <circle cx="497" cy="127" r="19" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="3 4" class="sb-anim-spin"/>
    </svg>`
  },
  {
    tab: '05',
    caption: '05 // MOBILE APP · MAP · RING · AR',
    svg: `<svg viewBox="0 0 640 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Phone 1: Mobile Urban Acoustic Map -->
      <rect x="76" y="22" width="124" height="236" rx="14" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5"/>
      <line x1="120" y1="36" x2="156" y2="36" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <!-- Portrait Map Grid + Pulsing Pins -->
      <path d="M88 86 H188 M88 134 H188 M88 182 H188 M120 52 V204 M156 52 V204" stroke="currentColor" stroke-opacity="0.14"/>
      <rect x="96" y="96" width="22" height="30" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="132" y="64" width="44" height="22" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="144" y="142" width="34" height="28" stroke="currentColor" stroke-opacity="0.45"/>
      <circle cx="138" cy="116" r="18" stroke="#e1251b" stroke-width="1.1" class="sb-anim-pulse"/>
      <circle cx="138" cy="116" r="4.5" fill="#e1251b"/>
      <circle cx="160" cy="156" r="4" fill="#e1251b"/>
      <circle cx="108" cy="166" r="3.5" fill="currentColor"/>
      <path d="M108 166 L138 116 L160 156" stroke="#e1251b" stroke-width="1.1" stroke-dasharray="4 4" class="sb-anim-dash"/>
      <!-- Bottom Audio Transport Pill -->
      <rect x="90" y="216" width="96" height="26" rx="4" stroke="#e1251b" stroke-width="1.2"/>
      <polygon points="102,224 102,234 111,229" fill="#e1251b"/>
      <path d="M120 229 Q130 222 140 229 T160 229 T176 229" stroke="currentColor" stroke-width="1.2"/>

      <!-- Flow Arrow 1 -> 2 -->
      <line x1="214" y1="140" x2="244" y2="140" stroke="#e1251b" stroke-width="1.3" stroke-dasharray="4 3" class="sb-anim-dash"/>

      <!-- Phone 2: Mobile Ring Orbit View -->
      <rect x="258" y="22" width="124" height="236" rx="14" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.5"/>
      <line x1="302" y1="36" x2="338" y2="36" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <!-- Top Mode Switcher Pill (Map | Ring) -->
      <rect x="280" y="50" width="80" height="16" rx="2" stroke="currentColor" stroke-opacity="0.4"/>
      <rect x="320" y="50" width="40" height="16" rx="2" fill="#e1251b"/>
      <!-- Ring Orbit -->
      <circle cx="320" cy="146" r="38" stroke="currentColor" stroke-width="2.2"/>
      <circle cx="320" cy="146" r="26" stroke="#e1251b" stroke-width="1.5"/>
      <ellipse cx="320" cy="146" rx="48" ry="14" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3 4"/>
      <rect x="284" y="218" width="72" height="22" rx="3" stroke="currentColor" stroke-opacity="0.6"/>

      <!-- Flow Arrow 2 -> 3 -->
      <line x1="396" y1="140" x2="426" y2="140" stroke="#e1251b" stroke-width="1.3" stroke-dasharray="4 3" class="sb-anim-dash"/>

      <!-- Phone 3: Mobile AR Placement -->
      <rect x="440" y="22" width="124" height="236" rx="14" stroke="#e1251b" stroke-width="1.5"/>
      <line x1="484" y1="36" x2="520" y2="36" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <!-- AR Reticle Corner Brackets -->
      <path d="M460 78 V62 H476 M544 78 V62 H528 M460 198 V214 H476 M544 198 V214 H528" stroke="#e1251b" stroke-width="1.5"/>
      <!-- Ground Plane Grid + Floating Ring -->
      <polygon points="502,168 548,188 502,208 456,188" stroke="currentColor" stroke-opacity="0.35" stroke-dasharray="3 3"/>
      <circle cx="502" cy="134" r="30" stroke="currentColor" stroke-width="2"/>
      <circle cx="502" cy="134" r="19" stroke="#e1251b" stroke-width="1.4"/>
      <circle cx="502" cy="134" r="40" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="3 5" class="sb-anim-spin"/>
    </svg>`
  }
];

function renderStoryboard(container, activeIdx = 0) {
  const frame = RING_STORYBOARD[activeIdx] || RING_STORYBOARD[0];
  container.innerHTML = `
    <div class="sb-tabs" role="tablist" aria-label="Ring app storyboard stages">
      ${RING_STORYBOARD.map((s, i) => `
        <button type="button" class="sb-tab${i === activeIdx ? ' active' : ''}" data-sb-idx="${i}" role="tab" aria-selected="${i === activeIdx}">
          ${s.tab}
        </button>
      `).join('')}
    </div>
    <div class="sb-frame">
      <div class="sb-visual">${frame.svg}</div>
      <div class="sb-caption">
        <strong>${frame.caption}</strong>
        <span>0${activeIdx + 1} / 0${RING_STORYBOARD.length}</span>
      </div>
    </div>
    <div class="sb-footer">
      <div class="sb-nav">
        <button type="button" class="sb-nav-btn" data-sb-step="-1">←</button>
        <button type="button" class="sb-nav-btn" data-sb-step="1">→</button>
      </div>
      <a href="ring-visualizer.html" class="archive-link" style="margin-top: 0;">Launch 3D Visualizer ↗</a>
    </div>
  `;

  container.querySelectorAll('[data-sb-idx]').forEach(btn => {
    btn.addEventListener('click', () => renderStoryboard(container, Number(btn.getAttribute('data-sb-idx'))));
  });
  container.querySelectorAll('[data-sb-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.getAttribute('data-sb-step'));
      const next = (activeIdx + delta + RING_STORYBOARD.length) % RING_STORYBOARD.length;
      renderStoryboard(container, next);
    });
  });
}

function renderRingShowcase(container) {
  container.innerHTML = `
    <div class="ring-showcase-grid">
      <div class="ring-film-col">
        <div class="ring-video-frame">
          <video id="ringProcessVideo" controls playsinline preload="metadata"
            poster="assets/ring-of-sound/poster.jpg">
            <source src="assets/ring-of-sound/berlin-01-ring-of-sound.mp4" type="video/mp4">
          </video>
        </div>
        <div class="ring-film-meta">
          <span><b>BERLIN 01</b> · 00:41:21</span>
          <span>9:16 FILM</span>
        </div>
        <div class="ring-film-actions">
          <a href="ring-visualizer.html" class="archive-link">Launch 3D Visualizer ↗</a>
        </div>
      </div>

      <div class="ring-process-col">
        <p class="ring-process-intro">
          From urban sound recording to 3D-printed ring. Select any chapter to jump to that part of the film.
        </p>
        <div class="ring-process-list" role="list">
          <button type="button" class="ring-step is-active" data-ring-seek="0" role="listitem">
            <div class="ring-step-thumb">
              <img src="assets/ring-of-sound/step-01-capture.jpg" alt="Alexanderplatz acoustic listening portal">
            </div>
            <div class="ring-step-copy">
              <div class="ring-step-head">
                <span class="ring-step-num">[01] PRESENCE &amp; LISTENING</span>
                <span class="ring-step-tc">00:00 – 00:15</span>
              </div>
              <h3 class="ring-step-title">Listening to a Place</h3>
              <p class="ring-step-desc">
                Everyday sounds across Berlin (footsteps, street hum, passing trains) serve as the raw input rather than visual documentation.
              </p>
              <span class="ring-step-specs">Atmosphere · Spatial Listening · Acoustic Signature</span>
            </div>
          </button>

          <button type="button" class="ring-step" data-ring-seek="15.52" role="listitem">
            <div class="ring-step-thumb">
              <img src="assets/ring-of-sound/step-02-studio.jpg" alt="Curated acoustic memory profile interface">
            </div>
            <div class="ring-step-copy">
              <div class="ring-step-head">
                <span class="ring-step-num">[02] INTIMATE SIGNAL</span>
                <span class="ring-step-tc">00:15 – 00:20</span>
              </div>
              <h3 class="ring-step-title">Curating the Memory</h3>
              <p class="ring-step-desc">
                Multiple recordings are combined into a single acoustic profile, organizing time spent in the city into one shared geometric input.
              </p>
              <span class="ring-step-specs">Personal Archive · Tactile Intention · Memory Seed</span>
            </div>
          </button>

          <button type="button" class="ring-step" data-ring-seek="20.52" role="listitem">
            <div class="ring-step-thumb">
              <img src="assets/ring-of-sound/step-03-morph.jpg" alt="Sound waves transforming into circular form">
            </div>
            <div class="ring-step-copy">
              <div class="ring-step-head">
                <span class="ring-step-num">[03] ACOUSTIC FORM</span>
                <span class="ring-step-tc">00:20 – 00:31</span>
              </div>
              <h3 class="ring-step-title">Giving Sound Permanence</h3>
              <p class="ring-step-desc">
                Acoustic frequencies drive continuous spatial contours, turning recorded sound into a wearable geometry.
              </p>
              <span class="ring-step-specs">Vibration → Form · Sensory Translation</span>
            </div>
          </button>

          <button type="button" class="ring-step" data-ring-seek="31.91" role="listitem">
            <div class="ring-step-thumb">
              <img src="assets/ring-of-sound/step-04-silver.jpg" alt="Wearable memory object returned to urban life">
            </div>
            <div class="ring-step-copy">
              <div class="ring-step-head">
                <span class="ring-step-num">[04] CARRIED EXPERIENCE</span>
                <span class="ring-step-tc">00:31 – 00:41</span>
              </div>
              <h3 class="ring-step-title">The Experience Stays With You</h3>
              <p class="ring-step-desc">
                Worn back in the city where it was recorded, the ring ties a physical object directly to its site and sound.
              </p>
              <span class="ring-step-specs">Site Link · Physical Object · QR Audio</span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <div class="ring-gallery-section" id="ringGallerySection">
      <div class="ring-gallery-head">
        <span class="ring-gallery-kicker">PROCESS &amp; PHYSICAL PROTOTYPES</span>
        <span class="ring-gallery-note">Signal architecture, computational solvers, SLA resin &amp; titanium 3D prints, and QR-linked audio retrieval. Click any frame to enlarge</span>
      </div>

      <div class="ring-gallery-feature" id="ringGalleryFeature" hidden>
        <div class="ring-gallery-feature-bar">
          <span class="ring-gallery-feature-caption" id="ringGalleryFeatureCaption"></span>
          <button type="button" class="ring-gallery-feature-close" id="ringGalleryFeatureClose" aria-label="Close enlarged view">×</button>
        </div>
        <img id="ringGalleryFeatureImg" src="" alt="">
      </div>

      <div class="ring-gallery-grid">
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/process-01-method.jpg" data-ring-cap="01 // METHOD ARCHITECTURE: Architectural ink-and-wash workflow (City Skyline Sound → Parametric Solver → Perforated Titanium Ring)">
          <img src="assets/ring-of-sound/process-01-method.jpg" alt="Simplified hand-drawn architectural ink-and-wash diagram from city skyline and acoustic waves through Grasshopper planes and crimson mesh to titanium ring" loading="lazy">
          <span class="ring-gallery-cap">01 / Method Illustration</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/process-02-gh-wireframe.jpg" data-ring-cap="02 // GRASSHOPPER SOLVER &amp; MESH: Wave graph mappers (Frec01–Frec10) and node definition generating the triangulated ring mesh">
          <img src="assets/ring-of-sound/process-02-gh-wireframe.jpg" alt="Grasshopper parametric node definition paired with triangulated red wireframe ring mesh" loading="lazy">
          <span class="ring-gallery-cap">02 / Grasshopper Mesh Solver</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/process-03-morphology.jpg" data-ring-cap="03 // 10-STAGE RING MORPHOLOGY: Harmonic frequency curves (Frec01–Frec10) driving progressive porous ring variations">
          <img src="assets/ring-of-sound/process-03-morphology.jpg" alt="Ten Grasshopper frequency graph mappers above ten progressive parametric 3D ring morphology studies" loading="lazy">
          <span class="ring-gallery-cap">03 / Parametric Morphology</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-01-resin-hand.jpg" data-ring-cap="04 // TRANSLUCENT RESIN TEST: Early SLA 3D-printed 3-strand study checked for silhouette, bridge thickness & ergonomic wear">
          <img src="assets/ring-of-sound/proto-01-resin-hand.jpg" alt="Translucent 3D-printed SLA resin ring prototype held between fingers" loading="lazy">
          <span class="ring-gallery-cap">04 / Translucent SLA Study</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-02-resin-study-a.jpg" data-ring-cap="05 // APERTURE ITERATION A: Perforated crown geometry testing high-frequency void formation in clear resin">
          <img src="assets/ring-of-sound/proto-02-resin-study-a.jpg" alt="Macro photo of translucent SLA resin crown prototype with organic acoustic apertures" loading="lazy">
          <span class="ring-gallery-cap">05 / Aperture Study A</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-03-resin-study-b.jpg" data-ring-cap="06 // STRAND ITERATION B: Three-track waveform ribs fused into a continuous wearable band">
          <img src="assets/ring-of-sound/proto-03-resin-study-b.jpg" alt="Macro photo of 3-band undulating SLA resin ring iteration" loading="lazy">
          <span class="ring-gallery-cap">06 / Three-Band Study B</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-04-build-plate.jpg" data-ring-cap="07 // SLA RESIN PRINT ARRAY: Multi-seed SLA print batch pulled straight from the 3D printer build plate">
          <img src="assets/ring-of-sound/proto-04-build-plate.jpg" alt="Multiple black SLA 3D-printed rings attached to printer build plate" loading="lazy">
          <span class="ring-gallery-cap">07 / SLA Build Plate Array</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-05-cast-metal.jpg" data-ring-cap="08 // TITANIUM METAL 3D PRINT: Finished titanium 3D-printed prototype validating surface texture, wall gauge & structural voids">
          <img src="assets/ring-of-sound/proto-05-cast-metal.jpg" alt="Finished 3D-printed titanium metal ring prototype macro" loading="lazy">
          <span class="ring-gallery-cap">08 / Titanium 3D Print</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-06-qr-scan.jpg" data-ring-cap="09 // QR CODE TRAY SCAN: Reading the engraved QR card paired with each physical ring using a smartphone camera to recall its sound link">
          <img src="assets/ring-of-sound/proto-06-qr-scan.jpg" alt="Smartphone camera scanning engraved QR card inside grey ring prototype tray" loading="lazy">
          <span class="ring-gallery-cap">09 / QR Code Scan</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/ring-of-sound/proto-07-qr-playback.jpg" data-ring-cap="10 // WORN RING & AUDIO PLAYBACK: Scanned QR code launches the ring's paired sound/song player directly on the phone while wearing the titanium ring">
          <img src="assets/ring-of-sound/proto-07-qr-playback.jpg" alt="Wearing the 3D-printed titanium ring while opening and playing the paired track from the scanned QR code" loading="lazy">
          <span class="ring-gallery-cap">10 / Linked Audio Playback</span>
        </button>
      </div>
    </div>
  `;
  initRingShowcase();
}

function initProjectModal() {
  const modal = document.getElementById('specModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('closeSpecModal');
  const sbWrap = document.getElementById('storyboardWrap');
  if (!modal || !backdrop) return;

  const openModal = key => {
    const data = PROJECT_SPECS[key];
    if (!data) return;
    const setEl = (sel, val) => { const el = modal.querySelector(sel); if (el) el.textContent = val; };
    setEl('[data-spec-eyebrow]', data.eyebrow);
    setEl('[data-spec-title]', data.title);
    setEl('[data-spec-meta]', data.meta);
    setEl('[data-spec-thesis]', data.thesis);
    setEl('[data-spec-problem]', data.problem);
    setEl('[data-spec-system]', data.system);
    setEl('[data-spec-output]', data.output);
    const stackWrap = modal.querySelector('[data-spec-stack]');
    stackWrap.innerHTML = data.stack.map(t => `<span class="tag-chip">${t}</span>`).join('');

    if (sbWrap) {
      if (key === 'sonic_object') {
        sbWrap.hidden = false;
        renderRingShowcase(sbWrap);
      } else if (key === 'terrarium') {
        sbWrap.hidden = false;
        renderTerrariumShowcase(sbWrap);
      } else if (key === 'liminal') {
        sbWrap.hidden = false;
        renderLiminalShowcase(sbWrap);
      } else if (key === 'trades') {
        sbWrap.hidden = false;
        renderTradesShowcase(sbWrap);
      } else if (key === 'puercoespin') {
        sbWrap.hidden = false;
        renderPuercoespinShowcase(sbWrap);
      } else if (key === 'tokyo_workshop') {
        sbWrap.hidden = false;
        renderStoryboard(sbWrap, 0);
      } else {
        sbWrap.hidden = true;
        sbWrap.innerHTML = '';
      }
    }

    modal.classList.add('open');
    backdrop.classList.add('open');
  };

  const closeModal = () => {
    const vid = document.getElementById('ringProcessVideo');
    if (vid && typeof vid.pause === 'function') vid.pause();
    if (sbWrap) {
      sbWrap.querySelectorAll('video').forEach(v => {
        if (typeof v.pause === 'function') v.pause();
      });
      sbWrap.querySelectorAll('iframe').forEach(f => {
        f.setAttribute('src', '');
      });
    }
    modal.classList.remove('open');
    backdrop.classList.remove('open');
  };

  document.querySelectorAll('[data-inspect]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-inspect')));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* 6. Catalog Filters on projects.html */
function initCatalogFilters() {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  if (!buttons.length || !cards.length) return;

  const applyFilter = filter => {
    buttons.forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === filter));
    cards.forEach(card => {
      const cats = (card.getAttribute('data-category') || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter')));
  });

  const urlFilter = new URLSearchParams(window.location.search).get('filter');
  if (urlFilter) applyFilter(urlFilter);
}

/* 7. Direct Mail Copy-to-Clipboard */
function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText('tomasmena@gmail.com');
        btn.textContent = 'COPIED // TOMASMENA@GMAIL.COM';
        setTimeout(() => { btn.textContent = orig; }, 2200);
      } catch {
        window.location.href = 'mailto:tomasmena@gmail.com';
      }
    });
  });
}

/* 8. Floating Back-to-Top Button */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 420);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* 9. Interactive Dynamic Relaxation Parametric Mesh Canvas (Hero Left Visual) */
function initParametricCanvas() {
  const canvas = document.getElementById('parametricCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, t = 0;
  let pointer = { x: 0.5, y: 0.5, active: false };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize);

  const interactionHost = canvas.closest('.hero') || canvas;
  interactionHost.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width;
    pointer.y = (e.clientY - r.top) / r.height;
    pointer.active = true;
  });
  interactionHost.addEventListener('mouseleave', () => { pointer.active = false; });

  const cols = 18;
  const rows = 13;

  const render = () => {
    t += 0.015;
    const isLight = document.body.classList.contains('light-mode');
    ctx.clearRect(0, 0, width, height);

    const padX = width * 0.1;
    const padY = height * 0.14;
    const gridW = width - padX * 2;
    const gridH = height - padY * 2;

    const pts = [];
    for (let j = 0; j < rows; j++) {
      const row = [];
      for (let i = 0; i < cols; i++) {
        const u = i / (cols - 1);
        const v = j / (rows - 1);
        const dx = u - (pointer.active ? pointer.x : 0.5);
        const dy = v - (pointer.active ? pointer.y : 0.5);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wave = Math.sin(u * 5.2 + t) * Math.cos(v * 4.2 - t * 0.8) * 14;
        const pull = Math.exp(-dist * dist * 7.5) * (pointer.active ? -34 : -20);
        const x = padX + u * gridW + Math.sin(v * Math.PI) * (u - 0.5) * 12;
        const y = padY + v * gridH + wave + pull;
        row.push({ x, y, stress: Math.min(1, Math.abs(pull) / 28) });
      }
      pts.push(row);
    }

    ctx.lineWidth = 1;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const p = pts[j][i];
        if (i < cols - 1) {
          const right = pts[j][i + 1];
          ctx.strokeStyle = p.stress > 0.45
            ? (isLight ? 'rgba(232,93,36,0.7)' : 'rgba(217,72,15,0.7)')
            : (isLight ? 'rgba(244,241,234,0.22)' : 'rgba(26,25,23,0.22)');
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();
        }
        if (j < rows - 1) {
          const down = pts[j + 1][i];
          ctx.strokeStyle = p.stress > 0.35
            ? (isLight ? 'rgba(244,241,234,0.55)' : 'rgba(26,25,23,0.55)')
            : (isLight ? 'rgba(244,241,234,0.16)' : 'rgba(26,25,23,0.16)');
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(down.x, down.y);
          ctx.stroke();
        }
      }
    }

    // Highlight key structural nodes
    for (let j = 0; j < rows; j += 3) {
      for (let i = 0; i < cols; i += 3) {
        const p = pts[j][i];
        ctx.fillStyle = p.stress > 0.4
          ? (isLight ? '#e85d24' : '#d9480f')
          : (isLight ? '#f4f1ea' : '#1a1917');
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
    }

    requestAnimationFrame(render);
  };
  render();
}

/* 10. Ambient Oscilloscope / Glitch Resonance Canvas (The Alt Plus Hero Visual) */
function initEchoCanvas() {
  const canvas = document.getElementById('echoCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, t = 0, frame = 0;
  let pointer = { x: 0.5, y: 0.5, active: false };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize);

  const interactionHost = canvas.closest('.hero') || canvas;
  interactionHost.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width;
    pointer.y = (e.clientY - r.top) / r.height;
    pointer.active = true;
  });
  interactionHost.addEventListener('mouseleave', () => { pointer.active = false; });

  const rings = 9;
  const segments = 96;

  const render = () => {
    t += 0.022;
    frame++;
    ctx.clearRect(0, 0, width, height);

    const cx = width * (pointer.active ? 0.5 + (pointer.x - 0.5) * 0.16 : 0.5);
    const cy = height * (pointer.active ? 0.5 + (pointer.y - 0.5) * 0.16 : 0.5);
    const maxR = Math.min(width, height) * 0.42;

    // Subtle Bauhaus axis grid
    ctx.strokeStyle = 'rgba(231, 227, 217, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
    ctx.stroke();

    // Horizontal ambient audio waveform (Aphex / Warp oscilloscope)
    ctx.beginPath();
    const amp = pointer.active ? 18 + Math.abs(pointer.y - 0.5) * 32 : 14;
    const freq = pointer.active ? 0.03 + pointer.x * 0.05 : 0.04;
    for (let x = 0; x <= width; x += 3) {
      const env = Math.sin((x / width) * Math.PI);
      const y = cy + (Math.sin(x * freq + t * 2.2) * Math.cos(x * 0.015 - t) * amp * env);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(242, 242, 242, 0.72)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Concentric acoustic harmonics
    for (let r = 1; r <= rings; r++) {
      const ratio = r / rings;
      const baseRadius = maxR * ratio;
      ctx.beginPath();
      for (let s = 0; s <= segments; s++) {
        const angle = (s / segments) * Math.PI * 2;
        const mod = Math.sin(angle * 3 + t * 1.6 - r * 0.5) * (3 + ratio * 6)
                  + Math.cos(angle * 7 - t * 1.1 + r * 0.4) * (1.8 * ratio);
        const rad = baseRadius + mod;
        const x = cx + Math.cos(angle) * rad;
        const y = cy + Math.sin(angle) * rad;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      if (r === 4 || r === 8) {
        ctx.strokeStyle = 'rgba(225, 37, 27, 0.8)';
        ctx.lineWidth = 1.3;
      } else {
        ctx.strokeStyle = `rgba(242, 242, 242, ${0.1 + ratio * 0.16})`;
        ctx.lineWidth = 0.9;
      }
      ctx.stroke();
    }

    // Periodic micro-glitch horizontal tape-tear slice
    if (frame % 78 < 4) {
      const gy = Math.random() * height;
      const gh = 2 + Math.random() * 6;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(225, 37, 27, 0.48)' : 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(0, gy, width, gh);
    }

    requestAnimationFrame(render);
  };
  render();
}

/* 11. Auto-open target section dropdown when navigating via anchor links */
function initSectionDropdownLinks() {
  const openSectionById = id => {
    if (!id) return;
    const section = document.getElementById(id);
    if (!section) return;
    const dropdown = section.querySelector(':scope > details.section-dropdown');
    if (dropdown) dropdown.open = true;
  };

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const hash = link.getAttribute('href');
      if (hash && hash.length > 1) openSectionById(hash.slice(1));
    });
  });

  if (window.location.hash.length > 1) {
    openSectionById(window.location.hash.slice(1));
  }
}

/* 12. Adapt hero, full-viewport sections & half-scroll snap dynamically to the loaded display */
function initAdaptiveHero() {
  const hero = document.querySelector('.hero');
  const main = document.querySelector('main');
  const footer = document.querySelector('.site-footer');
  const sectionDropdowns = document.querySelectorAll('details.section-dropdown');
  if (!hero && !sectionDropdowns.length) return;

  const nav = document.querySelector('.top-nav');
  const syncViewport = () => {
    const navH = nav ? Math.round(nav.getBoundingClientRect().height) : 0;
    const footerH = footer ? Math.round(footer.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--nav-h', `${navH}px`);
    document.documentElement.style.setProperty('--footer-h', `${footerH}px`);
  };

  syncViewport();
  window.addEventListener('resize', syncViewport, { passive: true });
  window.addEventListener('orientationchange', syncViewport, { passive: true });

  let heroVisible = Boolean(hero);
  let snapLockedUntil = 0;

  const syncHeaderBrand = () => {
    document.body.classList.toggle('section-expanded', !heroVisible);
  };

  const syncMainOpenState = () => {
    if (!main) return;
    const anyOpen = Array.from(sectionDropdowns).some(d => d.open);
    main.classList.toggle('has-open-section', anyOpen);
  };

  if (hero && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(
      entries => {
        heroVisible = entries.some(entry => entry.isIntersecting);
        syncHeaderBrand();
      },
      { threshold: 0.15 }
    );
    heroObserver.observe(hero);
  }

  /* Snap cleanly out of half-scrolled hero states once the user finishes scrolling */
  if (hero && main) {
    let scrollTimer = null;
    let isTouching = false;

    const snapHeroIfHalfScrolled = () => {
      if (isTouching || Date.now() < snapLockedUntil) return;
      const heroEnd = Math.round(hero.offsetHeight);
      if (heroEnd <= 0) return;
      const y = window.scrollY;
      if (y > 4 && y < heroEnd - 4) {
        const target = y >= heroEnd * 0.5 ? heroEnd : 0;
        snapLockedUntil = Date.now() + 650;
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
    };

    window.addEventListener('touchstart', () => {
      isTouching = true;
      clearTimeout(scrollTimer);
    }, { passive: true });

    const onTouchRelease = () => {
      isTouching = false;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(snapHeroIfHalfScrolled, 140);
    };
    window.addEventListener('touchend', onTouchRelease, { passive: true });
    window.addEventListener('touchcancel', onTouchRelease, { passive: true });

    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(snapHeroIfHalfScrolled, 140);
    }, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        snapLockedUntil = Date.now() + 900;
      });
    });
  }

  sectionDropdowns.forEach(dropdown => {
    const section = dropdown.closest('.section');
    if (section && dropdown.open) section.classList.add('is-open');

    dropdown.addEventListener('toggle', () => {
      syncViewport();
      syncHeaderBrand();
      syncMainOpenState();
      if (!section) return;
      section.classList.toggle('is-open', dropdown.open);
      if (dropdown.open) {
        snapLockedUntil = Date.now() + 900;
        requestAnimationFrame(() => {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });
  });

  syncMainOpenState();
  syncHeaderBrand();
}

/* 13. Gallery Lightbox Helper & Project Showcases */
function initGalleryViewer() {
  const galleryItems = Array.from(document.querySelectorAll('[data-ring-img]'));
  const featureWrap = document.getElementById('ringGalleryFeature');
  const featureImg = document.getElementById('ringGalleryFeatureImg');
  const featureCap = document.getElementById('ringGalleryFeatureCaption');
  const featureClose = document.getElementById('ringGalleryFeatureClose');

  if (!featureWrap || !featureImg || !featureCap || !galleryItems.length) return;

  const closeFeature = () => {
    featureWrap.hidden = true;
    featureImg.removeAttribute('src');
    galleryItems.forEach(item => item.classList.remove('is-selected'));
  };

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-ring-img');
      const cap = item.getAttribute('data-ring-cap') || '';
      const wasSelected = item.classList.contains('is-selected') && !featureWrap.hidden;
      if (wasSelected) {
        closeFeature();
        return;
      }
      galleryItems.forEach(i => i.classList.toggle('is-selected', i === item));
      featureImg.src = src;
      featureImg.alt = cap;
      featureCap.textContent = cap;
      featureWrap.hidden = false;
      featureWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  if (featureClose) featureClose.addEventListener('click', closeFeature);
}

function renderTradesShowcase(container) {
  container.innerHTML = `
    <div class="ring-gallery-section lp-showcase-section">
      <div class="ring-gallery-head">
        <span class="ring-gallery-kicker">EXHIBITION FILM · FAVARA &amp; VENICE BIENNALE 2021</span>
        <span class="ring-gallery-note">Caracas Pavilion spatial exhibition · Audio-visual: Alvaro Leon · Computational Design: Tomás Mena</span>
      </div>
      <div class="trades-embed-wrap">
        <iframe
          src="https://www.youtube.com/embed/eYFBifVDTRo?rel=0"
          title="Trades of Cultural Capital · Favara Countless Cities &amp; Venice Biennale 2021"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen></iframe>
      </div>
      <div class="ring-film-actions">
        <a href="https://labprofab.org/tradesofculture/" target="_blank" rel="noopener noreferrer" class="archive-link">Explore Lab.Pro.Fab Documentation ↗</a>
      </div>
    </div>
  `;
}

function renderTerrariumShowcase(container) {
  container.innerHTML = `
    <div class="ring-gallery-section lp-showcase-section">
      <div class="ring-gallery-head">
        <span class="ring-gallery-kicker">LIVE O₂ SENSOR-TO-3D DIGITAL TWIN CAPTURE</span>
        <span class="ring-gallery-note">WebSocket stream from Glitch server into Grasshopper driving live O₂ concentration feedback inside the 3D Rhino dome model · <a href="https://www.umarts.se/visionary_projects/the-winter-garden/" target="_blank" rel="noopener noreferrer" class="archive-link" style="display: inline; margin: 0; font-size: inherit;">Official UmArts Project Page ↗</a></span>
      </div>

      <div class="lp-videos-grid">
        <div class="lp-video-card lp-video-card--contain">
          <video controls playsinline loop muted preload="metadata" poster="assets/winter-garden/wg-server-telemetry-poster.jpg">
            <source src="assets/winter-garden/wg-server-telemetry.mp4" type="video/mp4">
          </video>
          <span class="ring-gallery-cap">01 / WebSocket Server (Glitch) → Grasshopper LISTENING Node · 00:26</span>
        </div>
        <div class="lp-video-card lp-video-card--lightbg">
          <video controls playsinline loop muted preload="metadata" poster="assets/winter-garden/wg-o2-3d-twin-poster.jpg">
            <source src="assets/winter-garden/wg-o2-3d-twin.mp4" type="video/mp4">
          </video>
          <span class="ring-gallery-cap">02 / Live O₂ Concentration (Field 1 &amp; 2) → 3D Dome Twin · 00:35</span>
        </div>
      </div>

      <div class="ring-gallery-head lp-gallery-head">
        <span class="ring-gallery-kicker">SITE, FORM-FINDING, FABRICATION &amp; TELEMETRY ARCHIVE</span>
        <span class="ring-gallery-note">Site context, Kangaroo dynamic relaxation, unrolled gore fabrication, Euro-pallet assembly &amp; O₂ sensor cloches. Click any frame to enlarge</span>
      </div>

      <div class="ring-gallery-feature" id="ringGalleryFeature" hidden>
        <div class="ring-gallery-feature-bar">
          <span class="ring-gallery-feature-caption" id="ringGalleryFeatureCaption"></span>
          <button type="button" class="ring-gallery-feature-close" id="ringGalleryFeatureClose" aria-label="Close enlarged view">×</button>
        </div>
        <img id="ringGalleryFeatureImg" src="" alt="">
      </div>

      <div class="ring-gallery-grid ring-gallery-grid--four">
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-01-aerial-dome.jpg" data-ring-cap="01 // ARTS CAMPUS SITE CONTEXT: Aerial photograph of the blue pneumatic Winter Garden dome installed in the courtyard between Bildmuseet and Umeå School of Architecture along the Umeälven river (Photo: Sven-Erik Hilberer)">
          <img src="assets/winter-garden/wg-01-aerial-dome.jpg" alt="Aerial view of the blue inflatable Winter Garden dome between Bildmuseet and Umeå School of Architecture" loading="lazy">
          <span class="ring-gallery-cap">01 / Aerial Site View (Sven-Erik Hilberer)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-11-river-panorama.jpg" data-ring-cap="02 // RIVERFRONT PANORAMA: Wide view of Umeå Arts Campus reflected in the icy Umeälven river showing the translucent dome between Bildmuseet and UMA (Photo: Sven-Erik Hilberer)">
          <img src="assets/winter-garden/wg-11-river-panorama.jpg" alt="Riverside view of the inflated Winter Garden dome at Umeå Arts Campus" loading="lazy">
          <span class="ring-gallery-cap">02 / Riverfront Context (Sven-Erik Hilberer)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-02-winter-exterior.jpg" data-ring-cap="03 // PUBLIC ACTIVATION (DEC 3, 2022): Visitors gathering in winter conditions outside the translucent inflatable pavilion on the Arts Campus courtyard (Photo: Alejandro Haiek)">
          <img src="assets/winter-garden/wg-02-winter-exterior.jpg" alt="Visitors gathered outside the translucent blue Winter Garden dome in snow at Umeå Arts Campus" loading="lazy">
          <span class="ring-gallery-cap">03 / Public Launch (Alejandro Haiek)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-03-golden-hour.jpg" data-ring-cap="04 // NORDIC WINTER MICROCLIMATE: Backlit frosted membrane glowing at low Arctic sun with visitor silhouettes inside the shared heated space (Photo: Rebecca Rudolph)">
          <img src="assets/winter-garden/wg-03-golden-hour.jpg" alt="Golden-hour silhouette view through the frosted Winter Garden dome membrane" loading="lazy">
          <span class="ring-gallery-cap">04 / Frosted Dome Light (Rebecca Rudolph)</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/winter-garden/wg-07-dynamic-relaxation.gif" data-ring-cap="05 // DYNAMIC RELAXATION SIMULATION: Grasshopper + Kangaroo pneumatic inflation form-finding relaxing the flat radial pattern into the circular dome membrane">
          <img src="assets/winter-garden/wg-07-dynamic-relaxation.gif" alt="Animated Kangaroo dynamic relaxation form-finding simulation inflating the circular Winter Garden dome in Rhino and Grasshopper" loading="lazy">
          <span class="ring-gallery-cap">05 / Dynamic Relaxation (GIF)</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/winter-garden/wg-05-section.jpg" data-ring-cap="06 // ARCHITECTURAL SECTION: Inflatable envelope, positive-pressure air blower, stacked Euro-pallet landscape &amp; micro-terrarium domes">
          <img src="assets/winter-garden/wg-05-section.jpg" alt="Architectural cross-section drawing of people inhabiting stepped Euro-pallets inside the pneumatic dome" loading="lazy">
          <span class="ring-gallery-cap">06 / Dome Cross-Section</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/winter-garden/wg-06-radial-plan.png" data-ring-cap="07 // RADIAL AMPHITHEATER PLAN: Concentric modular Euro-pallet assembly inside the circular dome footprint for public discussions and gatherings">
          <img src="assets/winter-garden/wg-06-radial-plan.png" alt="Architectural plan diagram of radial modular Euro-pallet seating rings inside the dome" loading="lazy">
          <span class="ring-gallery-cap">07 / Radial Assembly Plan</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-08-fab-tools.jpg" data-ring-cap="08 // MEMBRANE FABRICATION KIT: Blue polyethylene film roll paired with a household heat-sealing iron, parchment paper, straightedges, scissors &amp; plotted pattern guides (Photo: Rebecca Rudolph)">
          <img src="assets/winter-garden/wg-08-fab-tools.jpg" alt="Flat-lay of translucent blue polyethylene film, heat-sealing iron, baking paper, spirit level, and plotted cutting templates" loading="lazy">
          <span class="ring-gallery-cap">08 / Seam Welding Kit (Rebecca Rudolph)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-09-fab-templates.jpg" data-ring-cap="09 // FULL-SCALE GORE CUTTING: Aligning and cutting numbered full-scale gore templates (strips 3–6) across the UMA studio floor before heat-welding the seams (Photo: Alejandro Haiek)">
          <img src="assets/winter-garden/wg-09-fab-templates.jpg" alt="Team member kneeling on large numbered paper patterns to cut a long blue polyethylene gore strip" loading="lazy">
          <span class="ring-gallery-cap">09 / Full-Scale Patterning (Alejandro Haiek)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-10-interior-pallets.jpg" data-ring-cap="10 // INTERIOR ASSEMBLY &amp; NIGHT TEST: Radial Euro-pallet amphitheater assembled under the inflated envelope with glowing O₂ cloches and Bildmuseet behind">
          <img src="assets/winter-garden/wg-10-interior-pallets.jpg" alt="Night interior view inside the inflated Winter Garden dome showing stepped wooden pallets and glowing blue terrarium cloches" loading="lazy">
          <span class="ring-gallery-cap">10 / Interior Assembly &amp; Pallets</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/winter-garden/wg-04-o2-sensor-cloche.jpg" data-ring-cap="11 // LIVE O₂ TELEMETRY PROTOTYPE: Glass-cloche terrarium instrumented with an Oxygen Sensor Pro and LED indicators streaming real-time ecological data via WebSocket into Grasshopper (Photo: Rebecca Rudolph)">
          <img src="assets/winter-garden/wg-04-o2-sensor-cloche.jpg" alt="Glass cloche terrarium with wired Oxygen Sensor Pro electronics glowing inside the dome" loading="lazy">
          <span class="ring-gallery-cap">11 / O₂ Sensor Cloche (Rebecca Rudolph)</span>
        </button>
      </div>
    </div>
  `;
  initGalleryViewer();
}

function renderPuercoespinShowcase(container) {
  container.innerHTML = `
    <div class="ring-gallery-section lp-showcase-section">
      <div class="ring-gallery-head">
        <span class="ring-gallery-kicker">SCULPTURE, MORPHOGENESIS &amp; KARAMBA3D FEA ARCHIVE</span>
        <span class="ring-gallery-note">Original KuZo stainless-steel sculpture (Serie A-tiras, 2015), Rhino/Grasshopper bending reconstruction &amp; Karamba3D FEA scaling. Click any frame to enlarge</span>
      </div>

      <div class="ring-gallery-feature" id="ringGalleryFeature" hidden>
        <div class="ring-gallery-feature-bar">
          <span class="ring-gallery-feature-caption" id="ringGalleryFeatureCaption"></span>
          <button type="button" class="ring-gallery-feature-close" id="ringGalleryFeatureClose" aria-label="Close enlarged view">×</button>
        </div>
        <img id="ringGalleryFeatureImg" src="" alt="">
      </div>

      <div class="ring-gallery-grid ring-gallery-grid--four">
        <button type="button" class="ring-gallery-item" data-ring-img="assets/puercoespin/pk-01-steel-front.jpg" data-ring-cap="01 // ORIGINAL SCULPTURE · FRONT VIEW: KuZo (Zoltan Kunckel), Puercoespín (Serie A-tiras, 2015), 1.5 mm waterjet-cut &amp; hand-bent stainless steel, 23 × 23.8 × 33 cm">
          <img src="assets/puercoespin/pk-01-steel-front.jpg" alt="Symmetrical front view of Puercoespín stainless steel sculpture by KuZo" loading="lazy">
          <span class="ring-gallery-cap">01 / Steel Front View</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/puercoespin/pk-02-steel-perspective.jpg" data-ring-cap="02 // RADIAL RIB SWEEP: 3/4 view of the cantilevered stainless-steel strips curling out of a single triangular sheet without a separate base">
          <img src="assets/puercoespin/pk-02-steel-perspective.jpg" alt="Three-quarter view of curved stainless steel ribs in KuZo Puercoespín sculpture" loading="lazy">
          <span class="ring-gallery-cap">02 / 3/4 Rib Perspective</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/puercoespin/pk-03-steel-interior.jpg" data-ring-cap="03 // NESTED V-CUT SHEET: Close-up showing the concentric triangular waterjet cuts and specular reflections along the folded metal">
          <img src="assets/puercoespin/pk-03-steel-interior.jpg" alt="Diagonal view revealing nested triangular cuts in polished stainless steel" loading="lazy">
          <span class="ring-gallery-cap">03 / Nested V-Cut Sheet</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/puercoespin/pk-04-steel-profile.jpg" data-ring-cap="04 // SIDE PROFILE: Continuous structural tension across the thin steel spine where flat base meets arched ribbons">
          <img src="assets/puercoespin/pk-04-steel-profile.jpg" alt="Side profile of Puercoespín showing arched stainless steel ribbons" loading="lazy">
          <span class="ring-gallery-cap">04 / Side Profile</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-05-cut-pattern.jpg" data-ring-cap="05 // 2D CUT GEOMETRY: Nested triangular strip pattern digitized as the flat initial state for the Rhino/Grasshopper solver">
          <img src="assets/puercoespin/pk-05-cut-pattern.jpg" alt="Red 2D nested triangular V-cut pattern diagram" loading="lazy">
          <span class="ring-gallery-cap">05 / 2D Cut Pattern</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-06-frame-field.jpg" data-ring-cap="06 // SURFACE FRAME FIELD: Discretized directional frames over the target double-curved shell guiding strip orientation">
          <img src="assets/puercoespin/pk-06-frame-field.jpg" alt="Parametric green local frame field mapped above the red triangular cut pattern" loading="lazy">
          <span class="ring-gallery-cap">06 / Surface Frame Field</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-07-strip-curvature.jpg" data-ring-cap="07 // STRIP CURVATURE MAPPING: Mapping bent ribbon surfaces from nested triangular cuts onto the spatial envelope">
          <img src="assets/puercoespin/pk-07-strip-curvature.jpg" alt="Shaded green curved strip surfaces rising from the flat triangular cut pattern" loading="lazy">
          <span class="ring-gallery-cap">07 / Curvature Mapping</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-08-morph-unfold.jpg" data-ring-cap="08 // ALGORITHMIC MORPHOGENESIS: Grasshopper bending sequence unfolding individual strips from the flat cut plate">
          <img src="assets/puercoespin/pk-08-morph-unfold.jpg" alt="White parametric ribbons unfolding from the red triangular cut footprint" loading="lazy">
          <span class="ring-gallery-cap">08 / Strip Morphogenesis</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-09-arch-rear.jpg" data-ring-cap="09 // ARCHITECTURAL REAR VIEW: Full reconstructed 3D display shell above the triangular cut footprint">
          <img src="assets/puercoespin/pk-09-arch-rear.jpg" alt="Architectural-scale rear perspective render of Puercoespín over red cut lines" loading="lazy">
          <span class="ring-gallery-cap">09 / Architectural Rear View</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-10-arch-front.jpg" data-ring-cap="10 // ARCHITECTURAL FRONT ELEVATION: Shaded frontal view of the scaled pavilion-proportion shell">
          <img src="assets/puercoespin/pk-10-arch-front.jpg" alt="White architectural front elevation render of scaled Puercoespín" loading="lazy">
          <span class="ring-gallery-cap">10 / Architectural Front View</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-11-scale-envelope.jpg" data-ring-cap="11 // ARCHITECTURAL SCALING (2.58 × 1.51 m): Bounding-volume calibration scaling the 33 cm sculpture to human-scale architectural display proportions">
          <img src="assets/puercoespin/pk-11-scale-envelope.jpg" alt="Green bounding box showing 2.5767 by 1.5118 meter architectural scale envelope" loading="lazy">
          <span class="ring-gallery-cap">11 / Scaled Envelope (2.58 m)</span>
        </button>
        <button type="button" class="ring-gallery-item ring-gallery-item--drawing" data-ring-img="assets/puercoespin/pk-12-fea-displacement.jpg" data-ring-cap="12 // KARAMBA3D FEA DISPLACEMENT: Grasshopper finite-element displacement heatmap and 2.022 cm max displacement readout">
          <img src="assets/puercoespin/pk-12-fea-displacement.jpg" alt="Rhino and Grasshopper Karamba3D FEA displacement heatmap with 2.022477 cm readout" loading="lazy">
          <span class="ring-gallery-cap">12 / Karamba3D FEA (2.02 cm)</span>
        </button>
      </div>
    </div>
  `;
  initGalleryViewer();
}

function renderLiminalShowcase(container) {
  container.innerHTML = `
    <div class="ring-gallery-section lp-showcase-section">
      <div class="ring-gallery-head">
        <span class="ring-gallery-kicker">COMPUTATIONAL GROWTH SIMULATIONS</span>
        <span class="ring-gallery-note">Algorithmic pioneer-species colonization on stone ("islands of survival") · <a href="https://triennale.org/en/events/north-pole" target="_blank" rel="noopener noreferrer" class="archive-link" style="display: inline; margin: 0; font-size: inherit;">Official Triennale Milano Page ↗</a></span>
      </div>
      <div class="lp-videos-grid">
        <div class="lp-video-card">
          <video controls playsinline loop muted preload="metadata" poster="assets/liminal-phantoms/lp-growth-poster.jpg">
            <source src="assets/liminal-phantoms/liminal-growth.mp4" type="video/mp4">
          </video>
          <span class="ring-gallery-cap">01 / Tendril Regeneration Loop · 00:09 @ 30 fps</span>
        </div>
        <div class="lp-video-card">
          <video controls playsinline loop muted preload="metadata" poster="assets/liminal-phantoms/lp-sprouts-poster.jpg">
            <source src="assets/liminal-phantoms/liminal-sprouts.mp4" type="video/mp4">
          </video>
          <span class="ring-gallery-cap">02 / Multi-Seed Sprout Field · 00:08 @ 30 fps</span>
        </div>
      </div>

      <div class="ring-gallery-head lp-gallery-head">
        <span class="ring-gallery-kicker">EXHIBITION ARCHIVE &amp; DOCUMENTATION</span>
        <span class="ring-gallery-note">Installation drawings, 3D-scanned digital avatars, organism-on-stone colonization studies &amp; Triennale XR views. Click any frame to enlarge</span>
      </div>

      <div class="ring-gallery-feature" id="ringGalleryFeature" hidden>
        <div class="ring-gallery-feature-bar">
          <span class="ring-gallery-feature-caption" id="ringGalleryFeatureCaption"></span>
          <button type="button" class="ring-gallery-feature-close" id="ringGalleryFeatureClose" aria-label="Close enlarged view">×</button>
        </div>
        <img id="ringGalleryFeatureImg" src="" alt="">
      </div>

      <div class="ring-gallery-grid ring-gallery-grid--four">
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-01-drawing-a03.jpg" data-ring-cap="01 // EXHIBITION DRAWING A.03: North Pole Transborder Pavilion spatial overhead rig, XR glasses, 4-speaker array & floor topography">
          <img src="assets/liminal-phantoms/lp-01-drawing-a03.jpg" alt="Architectural axonometric and technical plan A.03 for Liminal Phantoms" loading="lazy">
          <span class="ring-gallery-cap">01 / Drawing A.03</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-02-avatar-scan.gif" data-ring-cap="02 // 3D-SCANNED DIGITAL AVATAR: Rotating photogrammetry rock & lichen fragment (#thephantoms #digitalavatars)">
          <img src="assets/liminal-phantoms/lp-02-avatar-scan.gif" alt="Animated 3D-scanned rock and lichen fragment" loading="lazy">
          <span class="ring-gallery-cap">02 / Digital Avatar Scan</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-03-gallery-monolith-bw.jpg" data-ring-cap="03 // MONOLITH STUDY (MONO): Wireframe spatial projection & gallery visitors wearing mixed-reality headsets">
          <img src="assets/liminal-phantoms/lp-03-gallery-monolith-bw.jpg" alt="Monochrome gallery render of vegetated rock monolith and XR headset visitors" loading="lazy">
          <span class="ring-gallery-cap">03 / Monolith Frame (B&amp;W)</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-04-gallery-monolith-color.jpg" data-ring-cap="04 // EXHIBITION PAVILION: Vegetated rock monolith enclosed in luminous projection grid with gallery visitors">
          <img src="assets/liminal-phantoms/lp-04-gallery-monolith-color.jpg" alt="Color render of Triennale Milano exhibition monolith with flora and XR headset visitors" loading="lazy">
          <span class="ring-gallery-cap">04 / Triennale XR Pavilion</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-05-catalogue-spread.jpg" data-ring-cap="05 // TRIENNALE CATALOGUE: 'Fantasmi Liminali: La Rinascita di un Paesaggio' publication spread & biological specimen preparation">
          <img src="assets/liminal-phantoms/lp-05-catalogue-spread.jpg" alt="Triennale Milano exhibition catalogue spread for Fantasmi Liminali" loading="lazy">
          <span class="ring-gallery-cap">05 / Exhibition Catalogue</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-06-behavioral-avatar.gif" data-ring-cap="06 // BEHAVIORAL BIO-SCULPTURE: 3D scan & simulated blue particle array exploring epigenetic territory & parametric life">
          <img src="assets/liminal-phantoms/lp-06-behavioral-avatar.gif" alt="Animated 3D-scanned mound specimen with simulated blue point cloud" loading="lazy">
          <span class="ring-gallery-cap">06 / Behavioral Modeling</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-07-vr-visitor.jpg" data-ring-cap="07 // EMBODIED XR WALKTHROUGH: Visitor wearing XR headset following floor topography contour markings in Milano gallery">
          <img src="assets/liminal-phantoms/lp-07-vr-visitor.jpg" alt="Monochrome photo of exhibition visitor wearing XR headset walking along floor contour lines" loading="lazy">
          <span class="ring-gallery-cap">07 / XR Gallery Visitor</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-08-bio-texture.jpg" data-ring-cap="08 // ECOLOGICAL AVATAR MACRO: Dense lichen & moss 3D micro-topography exhibited at 24th Triennale Milano #inequalities">
          <img src="assets/liminal-phantoms/lp-08-bio-texture.jpg" alt="Macro monochrome image of 3D-scanned lichen and moss ecological avatar" loading="lazy">
          <span class="ring-gallery-cap">08 / Bio-Avatar Macro</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-09-unrolled-simulation.jpg" data-ring-cap="09 // UV STONE UNROLL & SUCCESSION STUDY: Isometric 3D mesh unwrapped into animated moss, lichen & fungal texture planes">
          <img src="assets/liminal-phantoms/lp-09-unrolled-simulation.jpg" alt="Isometric stone monolith UV unrolling diagram and ecological succession sketch" loading="lazy">
          <span class="ring-gallery-cap">09 / UV Unroll &amp; Sketch</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-10-colonization-sequence.jpg" data-ring-cap="10 // SIX-STAGE MONOLITH COLONIZATION: Progressive stone organism simulation from wireframe grid & moisture pathways to pioneer lichen & moss">
          <img src="assets/liminal-phantoms/lp-10-colonization-sequence.jpg" alt="Six progressive stages of bio-organism colonization simulated across the monolith stone" loading="lazy">
          <span class="ring-gallery-cap">10 / Stone Colonization</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-11-ecology-succession.jpg" data-ring-cap="11 // MOISTURE & ROOT SUCCESSION TIMELINE: Timed hydration, pioneer flora trajectories & deep botanical root diagrams (0:10 to 1:20)">
          <img src="assets/liminal-phantoms/lp-11-ecology-succession.jpg" alt="Timestamped ecological succession simulation over stone monolith with root diagrams" loading="lazy">
          <span class="ring-gallery-cap">11 / Succession Timeline</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-12-unrolled-branching.jpg" data-ring-cap="12 // GRASSHOPPER GROWTH VECTORS: Procedural green branching tendrils and sprout tip nodes mapped over unrolled rock photogrammetry">
          <img src="assets/liminal-phantoms/lp-12-unrolled-branching.jpg" alt="Computational green branching organism network and red tip nodes over unrolled rock surface" loading="lazy">
          <span class="ring-gallery-cap">12 / Growth Vector Map</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-13-monolith-growth-01.gif" data-ring-cap="13 // MONOLITH BASE COLONIZATION: Rhino wireframe simulation of pioneer flora growth spreading across the lower monolith">
          <img src="assets/liminal-phantoms/lp-13-monolith-growth-01.gif" alt="Animated wireframe monolith showing base pioneer flora colonization" loading="lazy">
          <span class="ring-gallery-cap">13 / Monolith Base Growth</span>
        </button>
        <button type="button" class="ring-gallery-item" data-ring-img="assets/liminal-phantoms/lp-14-monolith-growth-02.gif" data-ring-cap="14 // MONOLITH CROWN GROWTH: Rhino wireframe simulation of upward branching colonization at the monolith apex">
          <img src="assets/liminal-phantoms/lp-14-monolith-growth-02.gif" alt="Animated wireframe monolith showing crown pioneer flora colonization" loading="lazy">
          <span class="ring-gallery-cap">14 / Monolith Crown Growth</span>
        </button>
      </div>
    </div>
  `;
  initGalleryViewer();
}

function initRingShowcase() {
  const video = document.getElementById('ringProcessVideo');
  const steps = Array.from(document.querySelectorAll('[data-ring-seek]'));
  if (!video || !steps.length) return;

  const seekPoints = steps.map(el => ({
    el,
    sec: Number(el.getAttribute('data-ring-seek')) || 0
  }));

  const setActiveStep = activeEl => {
    steps.forEach(s => s.classList.toggle('is-active', s === activeEl));
  };

  seekPoints.forEach(({ el, sec }) => {
    el.addEventListener('click', () => {
      setActiveStep(el);
      video.currentTime = sec;
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    });
  });

  video.addEventListener('timeupdate', () => {
    const t = video.currentTime;
    let current = seekPoints[0];
    for (const sp of seekPoints) {
      if (t + 0.1 >= sp.sec) current = sp;
    }
    setActiveStep(current.el);
  });

  initGalleryViewer();
}
