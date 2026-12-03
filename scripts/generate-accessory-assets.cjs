const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "src", "assets", "accessories");
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// Specific SVG shapes tailored to each actual piece for photographic realism
const items = [
  { id: "cyber-claw-ear-wrap", type: "claw" },
  { id: "barbed-waist-chain", type: "waist_chain" },
  { id: "industrial-curb-waist-chain", type: "curb_chain" },
  { id: "dagger-charm", type: "dagger" },
  { id: "eightball-charm", type: "eightball" },
  { id: "skull-lock-waist-charm", type: "lock" },
  { id: "liquid-silver-choker", type: "choker" },
  { id: "barbed-rosary-chain", type: "rosary" },
  { id: "gothic-cuban-link", type: "cuban" },
  { id: "bramble-thorn-ring", type: "crown_ring" },
  { id: "spider-signet-ring", type: "spider_ring" },
  { id: "vampire-fang-band", type: "fang_ring" }
];

function generatePhotorealisticGraphic(item, view) {
  const isAlt = view === "alt";
  const gradId = "metal_" + item.id.replace(/-/g, "_") + "_" + view;
  const shadowId = "shadow_" + item.id.replace(/-/g, "_") + "_" + view;

  let pieceContent = "";

  if (item.type === "dagger") {
    pieceContent = `
      <!-- Dagger Blade & Crossguard -->
      <path d="M0 -180 L22 -40 L45 -35 L45 -20 L15 -18 L12 80 L0 100 L-12 80 L-15 -18 L-45 -20 L-45 -35 L-22 -40 Z" 
            fill="url(#${gradId})" filter="url(#dropGlow)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.6"/>
      <path d="M0 -170 L2 -40 L0 90 L-2 -40 Z" fill="#ffffff" opacity="0.8"/>
      <!-- Pommel & Ring -->
      <circle cx="0" cy="-200" r="16" fill="none" stroke="url(#${gradId})" stroke-width="5"/>
    `;
  } else if (item.type === "eightball") {
    pieceContent = `
      <!-- Sphere Body -->
      <circle cx="0" cy="0" r="130" fill="url(#sphereShading)"/>
      <circle cx="-35" cy="-35" r="120" fill="url(#specularReflect)" opacity="0.4"/>
      <!-- 8 Ball Center Inset -->
      <circle cx="0" cy="0" r="55" fill="#f0ede6" filter="url(#dropGlow)"/>
      <text x="0" y="24" font-family="'Times New Roman', serif" font-weight="bold" font-size="70" fill="#111110" text-anchor="middle">8</text>
      <!-- Attachment Loop -->
      <path d="M0 -130 L0 -170" stroke="url(#${gradId})" stroke-width="16" stroke-linecap="round"/>
      <circle cx="0" cy="-185" r="22" fill="none" stroke="url(#${gradId})" stroke-width="8"/>
    `;
  } else if (item.type === "choker") {
    pieceContent = `
      <!-- Fluid Molten Silver Choker Contour -->
      <path d="M-180 40 C-180 -120 180 -120 180 40 C140 10 100 -20 0 -20 C-100 -20 -140 10 -180 40 Z" 
            fill="url(#${gradId})" filter="url(#dropGlow)" stroke="#ffffff" stroke-width="2" stroke-opacity="0.5"/>
      <path d="M-120 -50 C-40 -85 40 -85 120 -50" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    `;
  } else if (item.type === "waist_chain" || item.type === "curb_chain" || item.type === "rosary") {
    pieceContent = `
      <!-- Heavyweight Streetwear Chain Links Loop -->
      <path d="M-220 -80 C-120 -160 120 -160 220 -80 C180 120 -180 120 -220 -80 Z" 
            fill="none" stroke="url(#${gradId})" stroke-width="32" stroke-dasharray="24 12" stroke-linecap="round" filter="url(#dropGlow)"/>
      <path d="M-180 -50 C-100 -120 100 -120 180 -50" 
            fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="20 16" opacity="0.6"/>
      <!-- Carabiner Quick-Release Hardware -->
      <rect x="-24" y="60" width="48" height="90" rx="18" fill="none" stroke="url(#${gradId})" stroke-width="12"/>
      <line x1="-12" y1="105" x2="12" y2="105" stroke="#ffffff" stroke-width="4"/>
    `;
  } else if (item.type === "crown_ring" || item.type === "spider_ring" || item.type === "fang_ring") {
    pieceContent = `
      <!-- Sculpted Gothic Metal Ring -->
      <ellipse cx="0" cy="40" rx="110" ry="50" fill="none" stroke="#0a0a09" stroke-width="40"/>
      <ellipse cx="0" cy="30" rx="110" ry="50" fill="none" stroke="url(#${gradId})" stroke-width="32" filter="url(#dropGlow)"/>
      <!-- Top Detailed Motif -->
      <path d="M-80 -20 L-40 -80 L0 -30 L40 -80 L80 -20 L40 0 L-40 0 Z" 
            fill="url(#${gradId})" stroke="#ffffff" stroke-width="2" stroke-opacity="0.8"/>
      <circle cx="0" cy="-30" r="14" fill="#0d0c0b" stroke="url(#${gradId})" stroke-width="4"/>
    `;
  } else {
    // Elegant Cyber-Claw or Padlock
    pieceContent = `
      <rect x="-70" y="-30" width="140" height="130" rx="16" fill="url(#${gradId})" filter="url(#dropGlow)"/>
      <path d="M-45 -30 V-85 C-45 -125 45 -125 45 -85 V-30" fill="none" stroke="url(#${gradId})" stroke-width="24" stroke-linecap="round"/>
      <circle cx="0" cy="25" r="16" fill="#141312"/>
      <path d="M-4 25 L4 25 L6 60 L-6 60 Z" fill="#141312"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1067" width="800" height="1067" fill="none">
    <defs>
      <!-- Subtle Transparent Spotlight Glow fading seamlessly into page background -->
      <radialGradient id="rimLight_${item.id}_${view}" cx="50%" cy="46%" r="48%">
        <stop offset="0%" stop-color="#3a3733" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#242220" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#171615" stop-opacity="0"/>
      </radialGradient>
      
      <!-- Liquid Chrome Metal Shading -->
      <linearGradient id="${gradId}" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="18%" stop-color="#e8e8e8"/>
        <stop offset="38%" stop-color="#8c8c8c"/>
        <stop offset="52%" stop-color="#2e2e2e"/>
        <stop offset="70%" stop-color="#d6d6d6"/>
        <stop offset="85%" stop-color="#a6a6a6"/>
        <stop offset="100%" stop-color="#4a4a4a"/>
      </linearGradient>

      <!-- Spherical Lighting -->
      <radialGradient id="sphereShading" cx="35%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#55534f"/>
        <stop offset="45%" stop-color="#1f1e1c"/>
        <stop offset="90%" stop-color="#0d0c0b"/>
      </radialGradient>

      <radialGradient id="specularReflect" cx="30%" cy="25%" r="35%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>

      <!-- Soft Drop Shadows & Ambient Occlusion -->
      <filter id="dropGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#000000" flood-opacity="0.9"/>
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#ffffff" flood-opacity="0.15"/>
      </filter>
    </defs>

    <rect width="100%" height="100%" fill="url(#rimLight_${item.id}_${view})"/>

    <!-- Soft Floor Reflection / Contact Shadow -->
    <ellipse cx="400" cy="580" rx="260" ry="70" fill="#060505" opacity="0.85" filter="blur(30px)"/>

    <!-- 3D Studio Lit Product Silhouette -->
    <g transform="translate(400, 480) scale(${isAlt ? "1.12" : "1.0"})">
      ${pieceContent}
    </g>
  </svg>`;
}

items.forEach(item => {
  const file1 = path.join(dir, `${item.id}-front.svg`);
  const file2 = path.join(dir, `${item.id}-alt.svg`);
  fs.writeFileSync(file1, generatePhotorealisticGraphic(item, "front"), "utf8");
  fs.writeFileSync(file2, generatePhotorealisticGraphic(item, "alt"), "utf8");
});

console.log("Updated photorealistic luxury product SVGs.");
