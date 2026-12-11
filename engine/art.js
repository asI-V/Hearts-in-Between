/**
 * Renderizador de Cenários Atmosféricos Webtoon e Ilustrações Especiais (CGs)
 * HEARTS IN BETWEEN
 */
window.GameArt = (function () {
  function getBackgroundSVG(bgId) {
    switch (bgId) {
      case 'studio_day':
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="skyDay" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f7efe5"/>
                <stop offset="55%" stop-color="#e7dcd0"/>
                <stop offset="100%" stop-color="#c9bfb6"/>
              </linearGradient>
              <linearGradient id="sunShaft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="rgba(255,244,214,0.68)"/>
                <stop offset="100%" stop-color="rgba(255,244,214,0)"/>
              </linearGradient>
              <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#c5a487"/>
                <stop offset="100%" stop-color="#8b6b52"/>
              </linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#skyDay)"/>
            <!-- Cidade suave fora do janelão -->
            <rect x="60" y="90" width="980" height="520" fill="#dbe6ee"/>
            <rect x="110" y="250" width="120" height="360" fill="#c7d5e0"/>
            <rect x="260" y="190" width="150" height="420" fill="#bfd0dd"/>
            <rect x="440" y="280" width="110" height="330" fill="#cfdce6"/>
            <rect x="590" y="210" width="180" height="400" fill="#b8cad8"/>
            <rect x="810" y="260" width="160" height="350" fill="#c9d6e0"/>
            <!-- Molduras arquitetônicas do estúdio -->
            <rect x="0" y="0" width="1600" height="95" fill="#ede4d9"/>
            <rect x="0" y="90" width="70" height="540" fill="#e5d9cc"/>
            <rect x="1030" y="90" width="570" height="540" fill="#dfd3c5"/>
            <rect x="370" y="90" width="14" height="530" fill="#463e39"/>
            <rect x="700" y="90" width="14" height="530" fill="#463e39"/>
            <rect x="60" y="340" width="980" height="10" fill="#463e39"/>
            <!-- Piso e bancadas -->
            <rect x="0" y="610" width="1600" height="290" fill="url(#woodFloor)"/>
            <rect x="1090" y="210" width="420" height="270" rx="6" fill="#f7f2eb" stroke="#c8b9a9" stroke-width="4"/>
            <rect x="1130" y="245" width="150" height="190" fill="#d9cabd"/>
            <rect x="1310" y="245" width="160" height="90" fill="#a8b8c4"/>
            <rect x="1310" y="355" width="160" height="80" fill="#c59c87"/>
            <!-- Mesa criativa e planta -->
            <rect x="180" y="540" width="520" height="26" rx="4" fill="#6d5240"/>
            <rect x="220" y="566" width="18" height="160" fill="#3a2f29"/>
            <rect x="640" y="566" width="18" height="160" fill="#3a2f29"/>
            <ellipse cx="980" cy="540" rx="42" ry="70" fill="#6d8c74"/>
            <ellipse cx="945" cy="560" rx="34" ry="52" fill="#5b7862"/>
            <rect x="945" y="590" width="70" height="65" rx="6" fill="#d8cfc4"/>
            <!-- Raios de sol diagonais -->
            <polygon points="80,90 660,90 1120,900 320,900" fill="url(#sunShaft)"/>
          </svg>`;

      case 'cafe':
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#3c2a24"/>
                <stop offset="60%" stop-color="#5a3f34"/>
                <stop offset="100%" stop-color="#2b1e19"/>
              </linearGradient>
              <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(255,214,142,0.75)"/>
                <stop offset="100%" stop-color="rgba(255,214,142,0)"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#cafeWall)"/>
            <!-- Janela grande da cafeteria -->
            <rect x="80" y="100" width="780" height="470" rx="8" fill="#89a2b2"/>
            <rect x="80" y="100" width="780" height="470" rx="8" fill="rgba(246,198,145,0.28)"/>
            <rect x="330" y="100" width="14" height="470" fill="#2d201a"/>
            <rect x="600" y="100" width="14" height="470" fill="#2d201a"/>
            <!-- Prateleiras do balcão -->
            <rect x="940" y="150" width="560" height="450" fill="#2e201b"/>
            <rect x="980" y="230" width="480" height="14" fill="#6f4e3d"/>
            <rect x="980" y="340" width="480" height="14" fill="#6f4e3d"/>
            <circle cx="1060" cy="195" r="24" fill="#d9c6b0"/>
            <circle cx="1140" cy="195" r="24" fill="#c79e7a"/>
            <rect x="1240" y="170" width="46" height="60" rx="4" fill="#8ea39a"/>
            <!-- Luminárias pendentes -->
            <line x1="360" y1="0" x2="360" y2="190" stroke="#1e1511" stroke-width="5"/>
            <path d="M310,190 L410,190 L388,145 L332,145 Z" fill="#1e1511"/>
            <circle cx="360" cy="240" r="190" fill="url(#lampGlow)"/>
            <line x1="760" y1="0" x2="760" y2="170" stroke="#1e1511" stroke-width="5"/>
            <path d="M715,170 L805,170 L785,130 L735,130 Z" fill="#1e1511"/>
            <circle cx="760" cy="220" r="170" fill="url(#lampGlow)"/>
            <line x1="1220" y1="0" x2="1220" y2="165" stroke="#1e1511" stroke-width="5"/>
            <path d="M1170,165 L1270,165 L1248,125 L1192,125 Z" fill="#1e1511"/>
            <circle cx="1220" cy="220" r="210" fill="url(#lampGlow)"/>
            <!-- Mesas de madeira em primeiro plano -->
            <rect x="0" y="610" width="1600" height="290" fill="#3a2720"/>
            <ellipse cx="460" cy="670" rx="230" ry="42" fill="#8b6248"/>
            <ellipse cx="460" cy="664" rx="220" ry="34" fill="#a8795b"/>
            <ellipse cx="1140" cy="690" rx="260" ry="46" fill="#7c563f"/>
            <ellipse cx="1140" cy="683" rx="250" ry="38" fill="#9a6e52"/>
          </svg>`;

      case 'rooftop_night':
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0f1526"/>
                <stop offset="55%" stop-color="#1c2742"/>
                <stop offset="100%" stop-color="#313959"/>
              </linearGradient>
              <radialGradient id="cityGlow" cx="50%" cy="68%" r="55%">
                <stop offset="0%" stop-color="rgba(232,167,118,0.28)"/>
                <stop offset="100%" stop-color="rgba(15,21,38,0)"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#nightSky)"/>
            <rect width="1600" height="900" fill="url(#cityGlow)"/>
            <!-- Estrelas suaves -->
            <circle cx="220" cy="110" r="2" fill="#fff" opacity="0.6"/>
            <circle cx="480" cy="70" r="1.5" fill="#fff" opacity="0.5"/>
            <circle cx="940" cy="130" r="2.2" fill="#ffe8c7" opacity="0.7"/>
            <circle cx="1320" cy="90" r="1.8" fill="#fff" opacity="0.55"/>
            <!-- Horizonte urbano -->
            <rect x="40" y="420" width="110" height="300" fill="#141c30"/>
            <rect x="170" y="340" width="140" height="380" fill="#18223a"/>
            <rect x="330" y="390" width="120" height="330" fill="#12192c"/>
            <rect x="470" y="290" width="170" height="430" fill="#1b2640"/>
            <rect x="660" y="360" width="130" height="360" fill="#151e34"/>
            <rect x="810" y="270" width="180" height="450" fill="#1d2945"/>
            <rect x="1020" y="340" width="150" height="380" fill="#162038"/>
            <rect x="1190" y="310" width="190" height="410" fill="#19243d"/>
            <rect x="1400" y="380" width="160" height="340" fill="#141c31"/>
            <!-- Bokeh de janelas da cidade -->
            <g fill="#ffd89c" opacity="0.55">
              <circle cx="220" cy="420" r="5"/><circle cx="255" cy="460" r="4"/>
              <circle cx="520" cy="360" r="6"/><circle cx="560" cy="410" r="5"/>
              <circle cx="860" cy="340" r="7"/><circle cx="910" cy="390" r="5"/>
              <circle cx="1070" cy="420" r="6"/><circle cx="1260" cy="380" r="7"/>
              <circle cx="720" cy="450" r="5"/><circle cx="400" cy="470" r="4"/>
            </g>
            <!-- Parapeito e varal de luzes -->
            <path d="M0,130 Q400,230 800,150 T1600,140" fill="none" stroke="rgba(255,230,190,0.4)" stroke-width="2"/>
            <g fill="#ffe0a8">
              <circle cx="160" cy="172" r="7"/><circle cx="340" cy="190" r="8"/>
              <circle cx="560" cy="176" r="7"/><circle cx="780" cy="152" r="8"/>
              <circle cx="1020" cy="172" r="7"/><circle cx="1260" cy="174" r="8"/>
              <circle cx="1460" cy="152" r="7"/>
            </g>
            <rect x="0" y="640" width="1600" height="14" fill="#2c354f"/>
            <rect x="0" y="654" width="1600" height="246" fill="#121726"/>
          </svg>`;

      case 'apartment_night':
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="aptWall" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#1b2030"/>
                <stop offset="65%" stop-color="#25293b"/>
                <stop offset="100%" stop-color="#171924"/>
              </linearGradient>
              <radialGradient id="deskLamp" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(255,204,136,0.65)"/>
                <stop offset="100%" stop-color="rgba(255,204,136,0)"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#aptWall)"/>
            <!-- Janela ampla noturna -->
            <rect x="140" y="90" width="760" height="480" rx="6" fill="#11192b" stroke="#363d54" stroke-width="10"/>
            <rect x="515" y="90" width="10" height="480" fill="#2f354a"/>
            <g fill="#9ab8e8" opacity="0.35">
              <circle cx="240" cy="360" r="14"/><circle cx="380" cy="430" r="18"/>
              <circle cx="640" cy="340" r="12"/><circle cx="780" cy="410" r="16"/>
            </g>
            <circle cx="1180" cy="370" r="320" fill="url(#deskLamp)"/>
            <!-- Estante e abajur -->
            <rect x="990" y="170" width="440" height="430" fill="#1b1d28" rx="6"/>
            <rect x="1020" y="260" width="380" height="10" fill="#3a3330"/>
            <rect x="1020" y="390" width="380" height="10" fill="#3a3330"/>
            <rect x="1040" y="195" width="24" height="65" fill="#5e6b85"/>
            <rect x="1070" y="205" width="20" height="55" fill="#8f6d63"/>
            <rect x="1100" y="190" width="26" height="70" fill="#6f877b"/>
            <!-- Sofá / mesa de centro -->
            <rect x="0" y="610" width="1600" height="290" fill="#151721"/>
            <rect x="200" y="530" width="660" height="145" rx="18" fill="#2e3347"/>
            <rect x="1110" y="455" width="140" height="15" fill="#463932"/>
            <path d="M1140,455 L1220,455 L1200,390 L1160,390 Z" fill="#f2ca8f"/>
          </svg>`;

      case 'gallery_evening':
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="galBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#221e26"/>
                <stop offset="65%" stop-color="#332c35"/>
                <stop offset="100%" stop-color="#19161c"/>
              </linearGradient>
              <linearGradient id="spotBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="rgba(255,227,181,0.52)"/>
                <stop offset="100%" stop-color="rgba(255,227,181,0)"/>
              </linearGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#galBg)"/>
            <rect x="0" y="620" width="1600" height="280" fill="#28232b"/>
            <!-- Quadros e holofotes -->
            <polygon points="340,0 440,0 560,620 220,620" fill="url(#spotBeam)"/>
            <polygon points="750,0 850,0 990,620 610,620" fill="url(#spotBeam)"/>
            <polygon points="1160,0 1260,0 1400,620 1020,620" fill="url(#spotBeam)"/>
            <rect x="270" y="180" width="240" height="300" fill="#f0e7dc" stroke="#85715c" stroke-width="8"/>
            <rect x="295" y="205" width="190" height="250" fill="#45566e"/>
            <circle cx="390" cy="320" r="55" fill="#d9a57e" opacity="0.8"/>
            <rect x="660" y="160" width="280" height="330" fill="#f0e7dc" stroke="#85715c" stroke-width="8"/>
            <rect x="688" y="188" width="224" height="274" fill="#2c3340"/>
            <path d="M710,410 Q800,240 890,390" fill="none" stroke="#e8c391" stroke-width="10"/>
            <rect x="1090" y="190" width="240" height="290" fill="#f0e7dc" stroke="#85715c" stroke-width="8"/>
            <rect x="1115" y="215" width="190" height="240" fill="#594854"/>
            <rect x="1150" y="260" width="120" height="150" fill="#c9a892" opacity="0.7"/>
          </svg>`;

      case 'park_sunset':
      default:
        return `
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" class="bg-svg">
            <defs>
              <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f2a279"/>
                <stop offset="48%" stop-color="#f6c78e"/>
                <stop offset="100%" stop-color="#fde3b6"/>
              </linearGradient>
              <radialGradient id="sunOrb" cx="72%" cy="42%" r="35%">
                <stop offset="0%" stop-color="rgba(255,249,224,0.95)"/>
                <stop offset="45%" stop-color="rgba(255,204,130,0.45)"/>
                <stop offset="100%" stop-color="rgba(255,204,130,0)"/>
              </radialGradient>
            </defs>
            <rect width="1600" height="900" fill="url(#sunsetSky)"/>
            <rect width="1600" height="900" fill="url(#sunOrb)"/>
            <!-- Rio e montanhas distantes -->
            <path d="M0,450 Q420,380 860,440 T1600,420 L1600,620 L0,620 Z" fill="#b47d78" opacity="0.55"/>
            <rect x="0" y="540" width="1600" height="170" fill="#d99a79"/>
            <ellipse cx="1150" cy="600" rx="260" ry="22" fill="#ffe7ba" opacity="0.55"/>
            <!-- Árvores de outono e corrimão do mirante -->
            <circle cx="140" cy="240" r="210" fill="#9c5a46" opacity="0.88"/>
            <circle cx="290" cy="180" r="170" fill="#bf7452" opacity="0.82"/>
            <circle cx="1450" cy="220" r="200" fill="#a86349" opacity="0.82"/>
            <rect x="0" y="685" width="1600" height="215" fill="#4f362c"/>
            <rect x="0" y="670" width="1600" height="18" fill="#6b4a3d"/>
            <rect x="180" y="688" width="22" height="212" fill="#3b2821"/>
            <rect x="680" y="688" width="22" height="212" fill="#3b2821"/>
            <rect x="1180" y="688" width="22" height="212" fill="#3b2821"/>
          </svg>`;
    }
  }

  function renderCGMarkup(cgObj) {
    if (!cgObj) return '';
    if (cgObj.type === 'image') {
      return `
        <div class="cg-frame cg-image-mode">
          <img src="${cgObj.src}" alt="${cgObj.title}" class="cg-full-img" />
          <div class="cg-vignette"></div>
          <div class="cg-sparkles"></div>
        </div>
      `;
    }

    const bgSvg = getBackgroundSVG(cgObj.bg);
    const leftImg = cgObj.portraits[0];
    const rightImg = cgObj.portraits[1] || null;
    const isKiss = cgObj.type === 'composite_kiss';

    if (!rightImg) {
      return `
        <div class="cg-frame cg-composite ${cgObj.mood}">
          <div class="cg-bg-layer">${bgSvg}</div>
          <div class="cg-single-panel">
            <img src="${leftImg}" alt="${cgObj.title}" class="cg-panel-img zoom-soft" />
          </div>
          <div class="cg-vignette"></div>
          <div class="cg-sparkles"></div>
        </div>
      `;
    }

    return `
      <div class="cg-frame cg-composite ${cgObj.mood} ${isKiss ? 'cg-kiss-composition' : ''}">
        <div class="cg-bg-layer">${bgSvg}</div>
        <div class="cg-duo-panels ${isKiss ? 'closer' : ''}">
          <div class="cg-panel-card left-card">
            <img src="${leftImg}" alt="${cgObj.title}" class="cg-panel-img" />
          </div>
          <div class="cg-panel-card right-card">
            <img src="${rightImg}" alt="Protagonista" class="cg-panel-img mirror-x" />
          </div>
          ${isKiss ? '<div class="cg-kiss-glow"></div>' : ''}
        </div>
        <div class="cg-vignette"></div>
        <div class="cg-sparkles"></div>
      </div>
    `;
  }

  return {
    getBackgroundSVG,
    renderCGMarkup
  };
})();
