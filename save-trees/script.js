/* ==========================================================================
   Green Earth Studio JavaScript - Campaign Logic & Exporter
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
  const toggleTree = document.getElementById("toggle-tree");
  const toggleBirds = document.getElementById("toggle-birds");
  const toggleLeaves = document.getElementById("toggle-leaves");
  const toggleForest = document.getElementById("toggle-forest");
  const toggleIcons = document.getElementById("toggle-icons");
  const toggleCta = document.getElementById("toggle-cta");

  // SVG Containers
  const treeContainer = document.getElementById("tree-container");
  const floatingContainer = document.getElementById("floating-elements");
  const forestBg = document.getElementById("forest-bg");
  const birdsBg = document.getElementById("birds-bg");
  const leavesHeadlineFrame = document.getElementById("leaves-headline-frame");
  const liveCtaContainer = document.getElementById("live-cta-container");

  // State
  let scale = 1;

  // SVGs assets data (Strictly using Locked Palette: #1B5E20, #388E3C, #5D4037, #FFFFFF)
  const SVGs = {
    tree: `
      <svg viewBox="0 0 320 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Tree Trunk & Main Branches (Brown) -->
        <path d="M 148,180 L 172,180 L 178,310 C 178,310 188,320 205,320 L 115,320 C 132,320 142,310 142,310 L 148,180 Z" fill="#5D4037" />
        <path d="M 152,205 Q 115,175 90,185 Q 85,190 115,208 Z" fill="#5D4037" />
        <path d="M 168,205 Q 205,175 230,185 Q 235,190 205,208 Z" fill="#5D4037" />
        
        <!-- Foliage (Layered Green and Dark Green Clouds) -->
        <!-- Dark Green Back Foliage -->
        <circle cx="160" cy="120" r="75" fill="#1B5E20" />
        <circle cx="105" cy="140" r="55" fill="#1B5E20" />
        <circle cx="215" cy="140" r="55" fill="#1B5E20" />
        <circle cx="120" cy="85" r="50" fill="#1B5E20" />
        <circle cx="200" cy="85" r="50" fill="#1B5E20" />
        
        <!-- Green Front Foliage -->
        <circle cx="160" cy="120" r="60" fill="#388E3C" />
        <circle cx="110" cy="135" r="42" fill="#388E3C" />
        <circle cx="210" cy="135" r="42" fill="#388E3C" />
        <circle cx="130" cy="90" r="38" fill="#388E3C" />
        <circle cx="190" cy="90" r="38" fill="#388E3C" />

        <!-- White Highlights inside Foliage -->
        <path d="M 150,90 Q 160,75 160,95 Q 160,115 150,90 Z" fill="#FFFFFF" opacity="0.25" />
        <path d="M 110,130 Q 120,115 120,135 Q 120,155 110,130 Z" fill="#FFFFFF" opacity="0.25" />
        <path d="M 210,130 Q 220,115 220,135 Q 220,155 210,130 Z" fill="#FFFFFF" opacity="0.25" />
      </svg>
    `,
    forest: `
      <svg viewBox="0 0 1080 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Far Hills (Dark Green with opacity) -->
        <path d="M 0,1080 L 0,810 Q 240,710 540,790 T 1080,730 L 1080,1080 Z" fill="#1B5E20" opacity="0.15" />
        <!-- Middle Hills (Green with opacity) -->
        <path d="M 0,1080 L 0,860 Q 300,830 600,910 T 1080,830 L 1080,1080 Z" fill="#388E3C" opacity="0.22" />
        <!-- Near Hills (Dark Green with opacity) -->
        <path d="M 0,1080 L 0,920 Q 220,940 520,890 T 1080,945 L 1080,1080 Z" fill="#1B5E20" opacity="0.32" />
        
        <!-- Tiny background pines (Brown and Dark Green) -->
        <polygon points="120,780 110,805 130,805" fill="#1B5E20" opacity="0.25" />
        <polygon points="125,785 118,805 132,805" fill="#1B5E20" opacity="0.25" />
        <polygon points="240,760 228,790 252,790" fill="#1B5E20" opacity="0.2" />
        <polygon points="460,775 448,800 472,800" fill="#388E3C" opacity="0.3" />
        <polygon points="780,750 765,785 795,785" fill="#1B5E20" opacity="0.2" />
        <polygon points="900,770 890,795 910,795" fill="#388E3C" opacity="0.3" />
      </svg>
    `,
    birds: `
      <svg viewBox="0 0 1080 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Birds flying in the sky (Brown silhouettes) -->
        <!-- Flock Left -->
        <g transform="translate(180, 230)">
          <path d="M 0,0 Q 15,-10 30,5 Q 45,-10 60,0 Q 45,10 30,0 Q 15,10 0,0 Z" fill="#5D4037" opacity="0.45" />
          <path d="M -40,-30 Q -28,-38 -16,-26 Q -4,-38 8,-30 Q -4,-22 -16,-30 Q -28,-22 -40,-30 Z" fill="#5D4037" opacity="0.35" transform="scale(0.8)" />
          <path d="M 50,40 Q 60,32 70,42 Q 80,32 90,40 Q 80,48 70,40 Q 60,48 50,40 Z" fill="#5D4037" opacity="0.4" transform="scale(0.65)" />
        </g>
        
        <!-- Flock Right -->
        <g transform="translate(800, 200)">
          <path d="M 0,0 Q 15,-10 30,5 Q 45,-10 60,0 Q 45,10 30,0 Q 15,10 0,0 Z" fill="#1B5E20" opacity="0.4" />
          <path d="M 50,-20 Q 62,-28 74,-16 Q 86,-28 98,-20 Q 86,-12 74,-20 Q 62,-12 50,-20 Z" fill="#1B5E20" opacity="0.3" transform="scale(0.8)" />
        </g>
      </svg>
    `,
    leavesHeadline: `
      <svg viewBox="0 0 1080 1080" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Left Corner Foliage -->
        <g transform="translate(45, 45) rotate(-10)">
          <path d="M 0,0 C 20,40 50,60 90,65 C 80,45 60,20 0,0 Z" fill="#1B5E20" opacity="0.9" />
          <path d="M 10,20 C 35,50 65,70 120,70 C 100,45 80,25 10,20 Z" fill="#388E3C" opacity="0.9" />
          <path d="M 0,0 C 40,20 70,25 100,10 C 80,0 50,-5 0,0 Z" fill="#1B5E20" opacity="0.95" />
          <path d="M 5,-10 C 45,5 80,-5 110,-30 C 85,-30 50,-25 5,-10 Z" fill="#388E3C" opacity="0.85" />
        </g>
        
        <!-- Right Corner Foliage -->
        <g transform="translate(1035, 45) scale(-1, 1) rotate(-10)">
          <path d="M 0,0 C 20,40 50,60 90,65 C 80,45 60,20 0,0 Z" fill="#1B5E20" opacity="0.9" />
          <path d="M 10,20 C 35,50 65,70 120,70 C 100,45 80,25 10,20 Z" fill="#388E3C" opacity="0.9" />
          <path d="M 0,0 C 40,20 70,25 100,10 C 80,0 50,-5 0,0 Z" fill="#1B5E20" opacity="0.95" />
          <path d="M 5,-10 C 45,5 80,-5 110,-30 C 85,-30 50,-25 5,-10 Z" fill="#388E3C" opacity="0.85" />
        </g>
      </svg>
    `,
    leaf: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Floating leaf cluster -->
        <path d="M 40,60 C 40,60 22,48 22,30 C 22,12 40,8 40,8 C 40,8 58,12 58,30 C 58,48 40,60 40,60 Z" fill="#1B5E20" stroke="#FFFFFF" stroke-width="2.5" />
        <path d="M 40,8 C 38,24 40,42 40,60" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Small leaf shadow -->
        <path d="M 50,65 C 50,65 38,56 38,44 C 38,32 50,28 50,28 C 50,28 62,32 62,44 C 62,56 50,65 50,65 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(-35 50 65) scale(0.68)" />
      </svg>
    `,
    recycle: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Symmetrical 3-Arrow Recycling Symbol -->
        <g transform="translate(40,40)">
          <g transform="rotate(0)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" />
          </g>
          <g transform="rotate(120)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" />
          </g>
          <g transform="rotate(240)">
            <path d="M -8,-25 L 8,-25 L 0,-33 Z M -6,-25 C -6,-15 -2,-8 6,-5 L 4,0 C -6,-4 -11,-13 -11,-25 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" />
          </g>
        </g>
      </svg>
    `,
    nature: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Nature / Eco Globe (Dark Green outer, white line, brown trunk) -->
        <circle cx="40" cy="40" r="28" fill="#1B5E20" stroke="#FFFFFF" stroke-width="3" />
        <!-- Inner leaf shape representing nature globe -->
        <path d="M 40,18 C 50,28 50,46 40,56 C 30,46 30,28 40,18 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" />
        <path d="M 40,18 L 40,56" fill="none" stroke="#FFFFFF" stroke-width="1.5" />
        <!-- Small roots -->
        <path d="M 40,56 Q 32,64 30,65 M 40,56 Q 48,64 50,65" fill="none" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `,
    sapling: `
      <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Sapling (Brown stem, detailed leaves in Green and Dark Green) -->
        <!-- Stem -->
        <path d="M 40,45 Q 35,62 40,75" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round" />
        <!-- Left Leaf -->
        <path d="M 40,52 C 28,52 24,46 24,42 C 24,38 28,35 40,45" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round" />
        <!-- Right Leaf -->
        <path d="M 40,45 C 52,45 56,39 56,35 C 56,31 52,28 40,38" fill="#1B5E20" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round" />
        <!-- Top Budding Leaf -->
        <path d="M 40,35 Q 35,22 40,15 C 45,22 40,35 40,35 Z" fill="#388E3C" stroke="#FFFFFF" stroke-width="1.5" />
      </svg>
    `
  };

  // Render static SVG graphics on startup
  function initializeGraphics() {
    // Inject Main Tree SVG
    treeContainer.innerHTML = SVGs.tree;
    
    // Inject Forest Background
    forestBg.innerHTML = SVGs.forest;

    // Inject Birds Background
    birdsBg.innerHTML = SVGs.birds;

    // Inject Leaves Framing headline
    leavesHeadlineFrame.innerHTML = SVGs.leavesHeadline;

    // Inject Floating Surrounding Elements (Icons & Saplings)
    renderFloatingElements();
  }

  function renderFloatingElements() {
    floatingContainer.innerHTML = `
      <!-- Eco Leaf Icon (Top Left) -->
      <div class="floating-icon leaf" id="icon-leaf">${SVGs.leaf}</div>
      <!-- Recycling Loop Symbol (Top Right) -->
      <div class="floating-icon recycle" id="icon-recycle">${SVGs.recycle}</div>
      <!-- Nature Globe Icon (Middle Left) -->
      <div class="floating-icon nature" id="icon-nature">${SVGs.nature}</div>
      <!-- Sapling 1 (Bottom Left) -->
      <div class="floating-icon sapling-1" id="icon-sapling-1">${SVGs.sapling}</div>
      <!-- Sapling 2 (Bottom Right) -->
      <div class="floating-icon sapling-2" id="icon-sapling-2">${SVGs.sapling}</div>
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
    // Tree Illustration
    toggleTree.addEventListener("change", (e) => {
      treeContainer.style.display = e.target.checked ? "block" : "none";
    });

    // Birds in Flight
    toggleBirds.addEventListener("change", (e) => {
      birdsBg.style.display = e.target.checked ? "block" : "none";
    });

    // Leaves around Headline
    toggleLeaves.addEventListener("change", (e) => {
      leavesHeadlineFrame.style.display = e.target.checked ? "block" : "none";
    });

    // Forest Background (Hills)
    toggleForest.addEventListener("change", (e) => {
      forestBg.style.display = e.target.checked ? "block" : "none";
    });

    // Eco Icons & Saplings
    toggleIcons.addEventListener("change", (e) => {
      const displayState = e.target.checked ? "block" : "none";
      const leaf = document.getElementById("icon-leaf");
      const recycle = document.getElementById("icon-recycle");
      const nature = document.getElementById("icon-nature");
      const sapling1 = document.getElementById("icon-sapling-1");
      const sapling2 = document.getElementById("icon-sapling-2");

      if (leaf) leaf.style.display = displayState;
      if (recycle) recycle.style.display = displayState;
      if (nature) nature.style.display = displayState;
      if (sapling1) sapling1.style.display = displayState;
      if (sapling2) sapling2.style.display = displayState;
    });

    // CTA Button
    toggleCta.addEventListener("change", (e) => {
      liveCtaContainer.style.display = e.target.checked ? "flex" : "none";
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
      link.download = "save-trees-campaign.png";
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
      pdf.save("save-trees-poster.pdf");
      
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
