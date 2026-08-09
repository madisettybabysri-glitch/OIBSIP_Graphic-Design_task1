/* ==========================================================================
   EcoPoster Studio JavaScript - Campaign Logic & Exporter
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const headlineInput = document.getElementById("input-headline");
  const subheadlineInput = document.getElementById("input-subheadline");
  const bodyInput = document.getElementById("input-body");
  const ctaInput = document.getElementById("input-cta");

  const liveHeadline = document.getElementById("live-headline");
  const liveSubheadline = document.getElementById("live-subheadline");
  const liveBody = document.getElementById("live-body");
  const liveCta = document.getElementById("live-cta");

  // Layers Toggles
  const togglePollution = document.getElementById("toggle-pollution");
  const toggleTurtle = document.getElementById("toggle-turtle");
  const toggleReusables = document.getElementById("toggle-reusables");
  const toggleLeaves = document.getElementById("toggle-leaves");
  const toggleRecycling = document.getElementById("toggle-recycling");

  // SVG Containers
  const earthContainer = document.getElementById("earth-container");
  const wavesContainer = document.getElementById("earth-waves-container");
  const floatingContainer = document.getElementById("floating-elements");
  const pollutionBg = document.getElementById("pollution-bg");
  const leavesFrameBg = document.getElementById("leaves-frame-bg");

  // State
  let scale = 1;

  // SVGs assets data
  const SVGs = {
    earth: `
      <svg viewBox="0 0 320 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Blue Ocean Base -->
        <circle cx="160" cy="160" r="145" fill="#1565C0" stroke="#FFFFFF" stroke-width="6" />
        
        <!-- Continent outlines (Green & Light Green) -->
        <!-- North America -->
        <path d="M 80,85 C 90,65 110,60 130,68 C 142,72 148,60 156,65 C 162,70 160,82 152,90 C 140,102 135,115 130,125 C 122,135 110,138 102,128 C 98,122 88,124 82,120 C 76,115 72,105 80,85 Z" fill="#2E7D32" />
        
        <!-- South America -->
        <path d="M 102,128 C 112,128 122,132 124,142 C 125,152 118,168 114,180 C 110,192 102,210 96,225 C 92,235 84,242 80,232 C 78,222 82,210 86,195 C 90,180 85,168 87,158 C 90,148 95,138 102,128 Z" fill="#A5D6A7" />
        
        <!-- Eurasia -->
        <path d="M 160,75 C 170,60 185,55 205,62 C 220,68 235,58 245,68 C 255,78 260,92 250,102 C 240,112 250,128 240,138 C 230,148 215,142 208,148 C 202,152 192,158 185,152 C 178,148 170,138 165,128 C 160,118 170,108 175,98 C 180,88 152,82 160,75 Z" fill="#2E7D32" />
        
        <!-- Africa -->
        <path d="M 168,138 C 180,138 192,142 196,150 C 200,160 200,172 196,185 C 192,198 184,218 172,230 C 168,235 162,235 160,225 C 158,215 152,205 154,192 C 156,180 150,170 150,162 C 150,154 156,145 160,138 C 164,134 166,138 168,138 Z" fill="#A5D6A7" />
        
        <!-- Australia -->
        <path d="M 225,195 C 235,190 248,195 252,202 C 256,210 248,222 240,222 C 232,222 222,215 222,208 C 222,200 218,200 225,195 Z" fill="#2E7D32" />
        
        <!-- Greenland -->
        <path d="M 142,42 C 146,38 154,42 150,50 C 146,58 138,54 138,48 C 138,44 140,44 142,42 Z" fill="#FFFFFF" />
      </svg>
    `,
    waves: `
      <svg viewBox="0 0 440 440" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Layered Waves framing bottom of the Earth -->
        <!-- Light Green Wave -->
        <path d="M 30,300 Q 130,270 220,305 T 410,295 C 420,340 380,390 220,390 C 80,390 40,340 30,300 Z" fill="#A5D6A7" opacity="0.4" />
        <!-- Green Wave -->
        <path d="M 20,320 Q 120,295 210,322 T 420,312 C 430,350 390,400 210,400 C 70,400 30,355 20,320 Z" fill="#2E7D32" opacity="0.6" />
        <!-- Blue Wave -->
        <path d="M 10,340 Q 115,315 220,342 T 430,332 C 440,370 380,415 220,415 C 60,415 20,370 10,340 Z" fill="#1565C0" />
      </svg>
    `,
    turtle: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Flippers -->
        <path d="M 33,30 C 20,25 10,32 12,42 C 14,48 24,42 33,35" fill="#A5D6A7" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
        <path d="M 47,30 C 60,25 70,32 68,42 C 66,48 56,42 47,35" fill="#A5D6A7" stroke="#1565C0" stroke-width="2" stroke-linejoin="round"/>
        <!-- Rear Flippers -->
        <path d="M 34,55 C 24,60 22,68 28,70 C 34,72 36,65 37,58" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M 46,55 C 56,60 58,68 52,70 C 46,72 44,65 43,58" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Tail -->
        <path d="M 40,62 L 37,70 L 43,70 Z" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5"/>
        <!-- Head -->
        <ellipse cx="40" cy="16" rx="7" ry="9" fill="#A5D6A7" stroke="#1565C0" stroke-width="2"/>
        <!-- Shell (Main) -->
        <ellipse cx="40" cy="43" rx="19" ry="22" fill="#2E7D32" stroke="#FFFFFF" stroke-width="3"/>
        <!-- Shell Hex Pattern -->
        <polygon points="40,27 48,32 48,42 40,47 32,42 32,32" fill="none" stroke="#A5D6A7" stroke-width="1.5" />
        <polygon points="40,47 48,52 48,58 40,63 32,58 32,52" fill="none" stroke="#A5D6A7" stroke-width="1.5" />
        <line x1="40" y1="21" x2="40" y2="27" stroke="#A5D6A7" stroke-width="1.5"/>
        <line x1="40" y1="63" x2="40" y2="65" stroke="#A5D6A7" stroke-width="1.5"/>
        <line x1="21" y1="43" x2="32" y2="42" stroke="#A5D6A7" stroke-width="1.5"/>
        <line x1="59" y1="43" x2="48" y2="42" stroke="#A5D6A7" stroke-width="1.5"/>
      </svg>
    `,
    fish: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Fins -->
        <path d="M 40,25 C 45,15 52,18 52,25 Z" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5"/>
        <path d="M 40,55 C 45,65 52,62 52,55 Z" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5"/>
        <!-- Body -->
        <path d="M 15,40 C 25,25 52,25 62,40 C 52,55 25,55 15,40 Z" fill="#1565C0" stroke="#FFFFFF" stroke-width="2.5" />
        <!-- Tail -->
        <path d="M 62,40 L 73,28 L 69,40 L 73,52 Z" fill="#2E7D32" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
        <!-- Eye -->
        <circle cx="28" cy="36" r="3" fill="#FFFFFF"/>
        <circle cx="28.5" cy="35.5" r="1.2" fill="#1565C0"/>
        <!-- Gills line -->
        <path d="M 36,32 C 39,35 39,45 36,48" fill="none" stroke="#A5D6A7" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    bag: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Handles -->
        <path d="M 30,28 C 30,12 50,12 50,28" fill="none" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/>
        <!-- Bag Body -->
        <path d="M 22,28 L 58,28 C 61,28 63,30 62,33 L 57,71 C 56,73 53,75 50,75 L 30,75 C 27,75 24,73 23,71 L 18,33 C 17,30 19,28 22,28 Z" fill="#A5D6A7" stroke="#1565C0" stroke-width="3" stroke-linejoin="round"/>
        <!-- Reusable Leaf Stamp -->
        <path d="M 40,40 C 46,40 49,46 49,50 C 49,54 45,57 40,57 C 35,57 31,54 31,50 C 31,46 34,40 40,40 Z" fill="#2E7D32" />
        <path d="M 40,57 L 40,62" stroke="#2E7D32" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M 40,40 C 38,45 40,51 40,57" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
      </svg>
    `,
    bottle: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Loop cap -->
        <path d="M 34,16 C 34,9 46,9 46,16" fill="none" stroke="#2E7D32" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Cap -->
        <rect x="32" y="16" width="16" height="7" rx="2" fill="#2E7D32" stroke="#1565C0" stroke-width="1.5"/>
        <!-- Neck -->
        <rect x="36" y="23" width="8" height="6" fill="#A5D6A7" stroke="#1565C0" stroke-width="1.5"/>
        <!-- Main Stainless steel look flask -->
        <path d="M 28,29 C 28,29 25,33 25,39 L 25,70 C 25,73 27,75 30,75 L 50,75 C 53,75 55,73 55,70 L 55,39 C 55,33 52,29 52,29 Z" fill="#1565C0" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" />
        <!-- Soft Grip Grooves -->
        <line x1="28" y1="45" x2="52" y2="45" stroke="#A5D6A7" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="28" y1="52" x2="52" y2="52" stroke="#A5D6A7" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Eco Leaf Stamp on Bottle -->
        <path d="M 40,58 C 43,58 45,61 45,63 C 45,65 43,67 40,67 C 37,67 35,65 35,63 C 35,61 37,58 40,58 Z" fill="#FFFFFF"/>
        <path d="M 40,58 L 40,60" stroke="#FFFFFF" stroke-width="1"/>
      </svg>
    `,
    recycle: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Symmetrical 3-Arrow Recycling Symbol using rotative groups -->
        <g transform="translate(40,40)">
          <!-- Arrow 1 -->
          <g transform="rotate(0)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#2E7D32" stroke="#FFFFFF" stroke-width="1" />
          </g>
          <!-- Arrow 2 -->
          <g transform="rotate(120)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#2E7D32" stroke="#FFFFFF" stroke-width="1" />
          </g>
          <!-- Arrow 3 -->
          <g transform="rotate(240)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#2E7D32" stroke="#FFFFFF" stroke-width="1" />
          </g>
        </g>
      </svg>
    `,
    leaf: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Floating leaf cluster -->
        <path d="M 40,60 C 40,60 22,48 22,30 C 22,12 40,8 40,8 C 40,8 58,12 58,30 C 58,48 40,60 40,60 Z" fill="#2E7D32" stroke="#FFFFFF" stroke-width="2.5" />
        <path d="M 40,8 C 38,24 40,42 40,60" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Small leaf shadow -->
        <path d="M 50,65 C 50,65 38,56 38,44 C 38,32 50,28 50,28 C 50,28 62,32 62,44 C 62,56 50,65 50,65 Z" fill="#A5D6A7" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(-35 50 65) scale(0.68)" />
      </svg>
    `,
    leavesFrame: `
      <svg viewBox="0 0 1080 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Top Left Corner Foliage -->
        <g transform="translate(40, 40) rotate(-15)">
          <path d="M 0,0 C 20,40 50,60 90,65 C 80,45 60,20 0,0 Z" fill="#2E7D32" opacity="0.85" />
          <path d="M 10,20 C 35,50 65,70 120,70 C 100,45 80,25 10,20 Z" fill="#A5D6A7" opacity="0.9" />
          <path d="M 0,0 C 40,20 70,25 100,10 C 80,0 50,-5 0,0 Z" fill="#2E7D32" opacity="0.95" />
          <path d="M 5,-10 C 45,5 80,-5 110,-30 C 85,-30 50,-25 5,-10 Z" fill="#A5D6A7" opacity="0.85" />
        </g>
        
        <!-- Top Right Corner Foliage -->
        <g transform="translate(1040, 40) scale(-1, 1) rotate(-15)">
          <path d="M 0,0 C 20,40 50,60 90,65 C 80,45 60,20 0,0 Z" fill="#2E7D32" opacity="0.85" />
          <path d="M 10,20 C 35,50 65,70 120,70 C 100,45 80,25 10,20 Z" fill="#A5D6A7" opacity="0.9" />
          <path d="M 0,0 C 40,20 70,25 100,10 C 80,0 50,-5 0,0 Z" fill="#2E7D32" opacity="0.95" />
          <path d="M 5,-10 C 45,5 80,-5 110,-30 C 85,-30 50,-25 5,-10 Z" fill="#A5D6A7" opacity="0.85" />
        </g>

        <!-- Left Border Leaves -->
        <g transform="translate(20, 480) rotate(45) scale(0.7)">
          <path d="M 0,0 C 25,45 65,45 90,20 C 65,0 35,5 0,0 Z" fill="#2E7D32" />
          <path d="M -10,30 C 10,65 50,65 75,40 C 50,20 20,25 -10,30 Z" fill="#A5D6A7" />
        </g>

        <!-- Right Border Leaves -->
        <g transform="translate(1060, 480) scale(-1, 1) rotate(45) scale(0.7)">
          <path d="M 0,0 C 25,45 65,45 90,20 C 65,0 35,5 0,0 Z" fill="#2E7D32" />
          <path d="M -10,30 C 10,65 50,65 75,40 C 50,20 20,25 -10,30 Z" fill="#A5D6A7" />
        </g>
      </svg>
    `,
    pollutionSilhouettes: `
      <svg viewBox="0 0 1080 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Faded single-use plastics in the background, showing pollution fading out -->
        
        <!-- Faded Bottle Bottom-Left -->
        <g transform="translate(150, 780) rotate(-25) scale(1.1)" opacity="0.1">
          <rect x="18" y="10" width="14" height="8" rx="2" fill="none" stroke="#1565C0" stroke-width="2.5" />
          <rect x="22" y="5" width="6" height="5" fill="none" stroke="#1565C0" stroke-width="2" />
          <path d="M 10,18 L 40,18 C 44,18 46,21 46,25 L 44,65 C 44,69 41,72 37,72 L 13,72 C 9,72 6,69 6,65 L 4,25 C 4,21 6,18 10,18 Z" fill="none" stroke="#1565C0" stroke-width="3" stroke-linejoin="round" />
          <line x1="6" y1="35" x2="44" y2="35" stroke="#1565C0" stroke-width="2"/>
          <line x1="5" y1="50" x2="45" y2="50" stroke="#1565C0" stroke-width="2"/>
        </g>

        <!-- Faded Disposable Cup Bottom-Right -->
        <g transform="translate(860, 790) rotate(35) scale(1.2)" opacity="0.08">
          <path d="M 12,15 L 38,15 L 32,65 C 32,68 30,70 27,70 L 23,70 C 20,70 18,68 18,65 Z" fill="none" stroke="#1565C0" stroke-width="3" stroke-linejoin="round" />
          <line x1="8" y1="15" x2="42" y2="15" stroke="#1565C0" stroke-width="3.5" stroke-linecap="round" />
          <!-- Straw -->
          <path d="M 25,15 L 25,0 L 35,-6" fill="none" stroke="#1565C0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </g>

        <!-- Faded Single Use Bag Middle-Right -->
        <g transform="translate(900, 520) rotate(-15) scale(1)" opacity="0.07">
          <path d="M 22,25 C 22,12 38,12 38,25 M 15,25 L 45,25 C 48,25 50,27 49,30 L 44,70 C 43,73 40,75 37,75 L 23,75 C 20,75 17,73 16,70 L 11,30 C 10,27 12,25 15,25 Z" fill="none" stroke="#1565C0" stroke-width="3" stroke-linejoin="round" />
          <!-- Crumple creases inside -->
          <path d="M 20,38 L 28,48 L 24,58 M 38,35 L 32,45 L 36,60" fill="none" stroke="#1565C0" stroke-width="2" />
        </g>

        <!-- Faded Crumpled Can / Plastic Cup Left -->
        <g transform="translate(80, 540) rotate(45) scale(0.9)" opacity="0.09">
          <path d="M 15,15 L 35,15 C 37,15 39,17 38,20 L 35,32 L 39,45 L 34,65 C 34,68 32,70 29,70 L 21,70 C 18,70 16,68 16,65 L 12,20 C 11,17 13,15 15,15 Z" fill="none" stroke="#1565C0" stroke-width="3" stroke-linejoin="round" />
          <line x1="12" y1="28" x2="38" y2="28" stroke="#1565C0" stroke-width="2"/>
          <line x1="16" y1="48" x2="36" y2="48" stroke="#1565C0" stroke-width="2"/>
        </g>

        <!-- Floating Plastic Ring Holder Center-Bottom Faded -->
        <g transform="translate(480, 840) rotate(10) scale(0.9)" opacity="0.06">
          <circle cx="20" cy="20" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <circle cx="44" cy="20" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <circle cx="68" cy="20" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <circle cx="20" cy="44" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <circle cx="44" cy="44" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <circle cx="68" cy="44" r="12" fill="none" stroke="#1565C0" stroke-width="3"/>
          <!-- Connecting joints -->
          <line x1="32" y1="20" x2="32" y2="44" stroke="#1565C0" stroke-width="3.5" />
          <line x1="56" y1="20" x2="56" y2="44" stroke="#1565C0" stroke-width="3.5" />
        </g>
      </svg>
    `
  };

  // Render static SVG graphics on startup
  function initializeGraphics() {
    // Inject Earth SVG
    earthContainer.innerHTML = SVGs.earth;
    
    // Inject Waves
    wavesContainer.innerHTML = SVGs.waves;

    // Inject Leaves Framing background
    leavesFrameBg.innerHTML = SVGs.leavesFrame;

    // Inject Background Pollution elements
    pollutionBg.innerHTML = SVGs.pollutionSilhouettes;

    // Inject Floating Surrounding Elements
    renderFloatingIcons();
  }

  function renderFloatingIcons() {
    floatingContainer.innerHTML = `
      <!-- Sea Turtle (Bottom Left) -->
      <div class="floating-icon turtle" id="icon-turtle">${SVGs.turtle}</div>
      <!-- Fish (Bottom Middle) -->
      <div class="floating-icon fish" id="icon-fish">${SVGs.fish}</div>
      <!-- Reusable Tote Bag (Top Right) -->
      <div class="floating-icon bag" id="icon-bag">${SVGs.bag}</div>
      <!-- Reusable Metal Bottle (Bottom Right) -->
      <div class="floating-icon bottle" id="icon-bottle">${SVGs.bottle}</div>
      <!-- Recycling Loop Symbol (Top Left) -->
      <div class="floating-icon recycle" id="icon-recycle">${SVGs.recycle}</div>
      <!-- Green Leaf Cluster (Top Middle) -->
      <div class="floating-icon leaf-1" id="icon-leaf-1">${SVGs.leaf}</div>
    `;
  }

  // Handle live inputs update
  function setupInputListeners() {
    headlineInput.addEventListener("input", (e) => {
      liveHeadline.textContent = e.target.value.toUpperCase();
    });

    subheadlineInput.addEventListener("input", (e) => {
      liveSubheadline.textContent = e.target.value;
    });

    bodyInput.addEventListener("input", (e) => {
      liveBody.textContent = e.target.value;
    });

    ctaInput.addEventListener("input", (e) => {
      liveCta.textContent = e.target.value;
    });
  }

  // Handle Layer toggles
  function setupLayerToggles() {
    // Background plastic waste
    togglePollution.addEventListener("change", (e) => {
      pollutionBg.style.display = e.target.checked ? "block" : "none";
    });

    // Turtle & Waves
    toggleTurtle.addEventListener("change", (e) => {
      const displayState = e.target.checked ? "block" : "none";
      wavesContainer.style.display = displayState;
      
      const turtle = document.getElementById("icon-turtle");
      const fish = document.getElementById("icon-fish");
      if (turtle) turtle.style.display = displayState;
      if (fish) fish.style.display = displayState;
    });

    // Reusable bag & bottle
    toggleReusables.addEventListener("change", (e) => {
      const displayState = e.target.checked ? "block" : "none";
      const bag = document.getElementById("icon-bag");
      const bottle = document.getElementById("icon-bottle");
      if (bag) bag.style.display = displayState;
      if (bottle) bottle.style.display = displayState;
    });

    // Framing Leaves
    toggleLeaves.addEventListener("change", (e) => {
      const displayState = e.target.checked ? "block" : "none";
      leavesFrameBg.style.display = displayState;
      
      const leafCluster = document.getElementById("icon-leaf-1");
      if (leafCluster) leafCluster.style.display = displayState;
    });

    // Recycling Symbol
    toggleRecycling.addEventListener("change", (e) => {
      const displayState = e.target.checked ? "block" : "none";
      const recycleIcon = document.getElementById("icon-recycle");
      if (recycleIcon) recycleIcon.style.display = displayState;
    });
  }

  // Scaling viewport to fit container
  function updateViewportScale() {
    const container = document.querySelector(".poster-viewport-container");
    const wrapper = document.getElementById("poster-wrapper");
    
    if (!container || !wrapper) return;
    
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    
    // Determine scale factor with padding
    const widthScale = (containerWidth - 60) / 1080;
    const heightScale = (containerHeight - 60) / 1080;
    
    scale = Math.min(widthScale, heightScale, 1); // Keep max at 1x in interface
    
    container.style.setProperty('--preview-scale', scale);
  }

  // Export Poster to PNG
  async function exportToPNG() {
    const posterElement = document.getElementById("poster-canvas");
    const btn = document.getElementById("btn-export-png");
    
    // Save original button layout
    const originalContent = btn.innerHTML;
    btn.innerHTML = `<span class="spinner"></span> Rendering Poster...`;
    btn.disabled = true;

    try {
      // Ensure all web fonts are fully loaded before rendering
      await document.fonts.ready;

      // Create a temporary staging area for clone
      const cloneContainer = document.createElement("div");
      cloneContainer.style.position = "absolute";
      cloneContainer.style.left = "-9999px";
      cloneContainer.style.top = "-9999px";
      cloneContainer.style.width = "1080px";
      cloneContainer.style.height = "1080px";
      document.body.appendChild(cloneContainer);

      const posterClone = posterElement.cloneNode(true);
      posterClone.style.transform = "none";
      posterClone.style.position = "relative";
      cloneContainer.appendChild(posterClone);

      // Force canvas size and rendering options in html2canvas
      const canvas = await html2canvas(posterClone, {
        width: 1080,
        height: 1080,
        scale: 2, // High DPI capture for print-crisp results (2160x2160px canvas downsampled)
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#FFFFFF",
        logging: false,
        onclone: (clonedDoc) => {
          // Double check fonts load inside the clone
          const clonedPoster = clonedDoc.getElementById("poster-canvas");
          clonedPoster.style.transform = "none";
        }
      });

      // Cleanup
      document.body.removeChild(cloneContainer);

      // Convert canvas to image download URL
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "plastic-free-planet-campaign.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("PNG rendering failed", error);
      alert("Failed to export image. Please try again.");
    } finally {
      btn.innerHTML = originalContent;
      btn.disabled = false;
    }
  }

  // Export Poster to PDF
  async function exportToPDF() {
    const posterElement = document.getElementById("poster-canvas");
    const btn = document.getElementById("btn-export-pdf");
    
    const originalContent = btn.innerHTML;
    btn.innerHTML = `<span class="spinner"></span> Generating PDF...`;
    btn.disabled = true;

    try {
      // Ensure all web fonts are fully loaded before rendering
      await document.fonts.ready;

      // Create temporary staging container
      const cloneContainer = document.createElement("div");
      cloneContainer.style.position = "absolute";
      cloneContainer.style.left = "-9999px";
      cloneContainer.style.top = "-9999px";
      cloneContainer.style.width = "1080px";
      cloneContainer.style.height = "1080px";
      document.body.appendChild(cloneContainer);

      const posterClone = posterElement.cloneNode(true);
      posterClone.style.transform = "none";
      posterClone.style.position = "relative";
      cloneContainer.appendChild(posterClone);

      // Render to canvas with same options as PNG export for consistency
      const canvas = await html2canvas(posterClone, {
        width: 1080,
        height: 1080,
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#FFFFFF",
        logging: false,
        onclone: (clonedDoc) => {
          const clonedPoster = clonedDoc.getElementById("poster-canvas");
          clonedPoster.style.transform = "none";
        }
      });

      document.body.removeChild(cloneContainer);

      // Use PNG format (lossless) in PDF to maintain absolute sharp text and vectors
      const dataUrl = canvas.toDataURL("image/png");
      
      // Load jsPDF from window
      const { jsPDF } = window.jspdf;
      
      // Create PDF matching 1080x1080 pt square format
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: [1080, 1080]
      });

      pdf.addImage(dataUrl, "PNG", 0, 0, 1080, 1080, "", "FAST");
      pdf.save("plastic-free-planet-poster.pdf");
      
    } catch (error) {
      console.error("PDF generation failed", error);
      alert("Failed to export PDF. Please try again.");
    } finally {
      btn.innerHTML = originalContent;
      btn.disabled = false;
    }
  }

  // Bind Export Buttons
  document.getElementById("btn-export-png").addEventListener("click", exportToPNG);
  document.getElementById("btn-export-pdf").addEventListener("click", exportToPDF);

  // Initialize
  initializeGraphics();
  setupInputListeners();
  setupLayerToggles();
  updateViewportScale();

  // Handle Resize
  window.addEventListener("resize", updateViewportScale);
  
  // Custom spinner style injection
  const style = document.createElement('style');
  style.innerHTML = `
    .spinner {
      display: inline-block;
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255,255,255,.3);
      border-radius: 50%;
      border-top-color: #fff;
      animation: spin 0.8s ease-in-out infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
});
