import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const projectRoot = "C:/Users/HP/.gemini/antigravity/scratch/trinhvanban-portfolio";
const outDir = path.join(projectRoot, "public/images");
const tmpDir = path.join(projectRoot, ".tmp_assets");
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

function renderSvgToPng(fileName, w, h, innerSvg, bg = "#faf9f6") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <style>
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .mono { font-family: Consolas, "Courier New", monospace; }
    .sans { font-family: "Segoe UI", Arial, sans-serif; }
  </style>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  ${innerSvg}
</svg>`;
  const htmlPath = path.join(tmpDir, `${fileName}.html`);
  const pngPath = path.join(outDir, fileName);
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:${bg};overflow:hidden;width:${w}px;height:${h}px;}</style></head><body>${svg}</body></html>`;
  fs.writeFileSync(htmlPath, html, "utf8");
  const prof = path.join(tmpDir, `p_${fileName.replace(/\W/g, "_")}`);
  try {
    execFileSync(
      CHROME,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        `--user-data-dir=${prof}`,
        `--window-size=${w},${h}`,
        "--force-device-scale-factor=1.5",
        `--screenshot=${pngPath}`,
        `file:///${htmlPath.replace(/\\/g, "/")}`,
      ],
      { stdio: "ignore", timeout: 25000 }
    );
  } catch (err) {
    if (!fs.existsSync(pngPath) || fs.statSync(pngPath).size < 1000) throw err;
  } finally {
    try { fs.rmSync(prof, { recursive: true, force: true }); } catch {}
  }
  console.log(`Generated ${fileName} (${fs.statSync(pngPath).size} bytes)`);
}

// 1. Portrait placeholder (editorial indigo ink architectural sketch frame)
renderSvgToPng("portrait-sketch.png", 680, 780, `
  <defs>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#3d3b6e" stroke-width="0.9" stroke-opacity="0.22"/>
    </pattern>
    <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#d8d6e2" stroke-width="0.7" stroke-opacity="0.65"/>
    </pattern>
  </defs>
  <rect x="28" y="28" width="624" height="724" fill="url(#grid)" stroke="#d8d6e2" stroke-width="1.5"/>
  <!-- Corner L-ticks -->
  <path d="M 28 54 L 28 28 L 54 28 M 626 28 L 652 28 L 652 54 M 28 726 L 28 752 L 54 752 M 626 752 L 652 752 L 652 726" fill="none" stroke="#3d3b6e" stroke-width="2.5"/>
  <!-- Minimal architectural ink portrait silhouette -->
  <g transform="translate(340, 355)" fill="none" stroke="#3d3b6e">
    <circle cx="0" cy="-95" r="78" fill="url(#hatch)" stroke-width="2.4"/>
    <path d="M -52 -135 C -25 -170, 48 -175, 68 -120" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Glasses ink hint -->
    <rect x="-46" y="-108" width="38" height="22" rx="4" stroke-width="2.2"/>
    <rect x="8" y="-108" width="38" height="22" rx="4" stroke-width="2.2"/>
    <line x1="-8" y1="-98" x2="8" y2="-98" stroke-width="2.2"/>
    <!-- Shoulders & collar shirt crosshatch -->
    <path d="M -165 210 C -155 88, -85 35, 0 35 C 85 35, 155 88, 165 210 Z" fill="url(#hatch)" stroke-width="2.4"/>
    <path d="M -38 38 L 0 92 L 38 38" stroke-width="2.2"/>
    <line x1="0" y1="92" x2="0" y2="210" stroke-width="1.6" stroke-dasharray="5,5"/>
  </g>
  <rect x="135" y="625" width="410" height="78" fill="#faf9f6" stroke="#3d3b6e" stroke-width="1.4" stroke-dasharray="6,4"/>
  <text x="340" y="658" text-anchor="middle" class="mono" font-size="14" fill="#3d3b6e" font-weight="bold">PORTRAIT PLACEHOLDER • PLATE 00</text>
  <text x="340" y="684" text-anchor="middle" class="mono" font-size="12.5" fill="#525266">Replace public/images/portrait-sketch.png</text>
`);

// Helper for 16:9 mockup frames (monochrome indigo ink vs full color!)
function buildCinemaMockup(isColor) {
  const bg = isColor ? "#0f172a" : "#f4f3f1";
  const card = isColor ? "#1e293b" : "#faf9f6";
  const stroke = isColor ? "#334155" : "#3d3b6e";
  const text = isColor ? "#f8fafc" : "#3d3b6e";
  const muted = isColor ? "#94a3b8" : "#525266";
  const screenStroke = isColor ? "#38bdf8" : "#3d3b6e";
  const seatStd = isColor ? "#3b82f6" : "none";
  const seatVip = isColor ? "#eab308" : "#e6e4ee";
  const seatCouple = isColor ? "#ec4899" : "#d8d6e2";
  const seatSel = isColor ? "#f97316" : "#3d3b6e";
  const seatSold = isColor ? "#475569" : "#cbd5e1";

  let seats = "";
  const rows = ["A", "B", "C", "D", "E", "F"];
  rows.forEach((r, ri) => {
    const y = 215 + ri * 46;
    seats += `<text x="95" y="${y + 22}" class="mono" font-size="14" fill="${muted}">${r}</text>`;
    for (let c = 0; c < 10; c++) {
      if (c === 4) continue; // center aisle
      const x = 135 + c * 46 + (c > 4 ? 14 : 0);
      let fill = seatStd;
      if (ri >= 2 && ri <= 4) fill = seatVip;
      if (ri === 5) fill = seatCouple;
      if ((ri === 2 && (c === 5 || c === 6)) || (ri === 3 && c === 3)) fill = seatSel;
      if (ri === 1 && (c === 2 || c === 3 || c === 7)) fill = seatSold;
      seats += `<rect x="${x}" y="${y}" width="32" height="28" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${isColor ? 1.2 : 1.6}"/>`;
    }
  });

  return `
    <!-- Browser window -->
    <rect x="28" y="24" width="904" height="492" rx="10" fill="${card}" stroke="${stroke}" stroke-width="2"/>
    <line x1="28" y1="64" x2="932" y2="64" stroke="${stroke}" stroke-width="1.4"/>
    <circle cx="54" cy="44" r="6" fill="${isColor ? "#ef4444" : "none"}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="76" cy="44" r="6" fill="${isColor ? "#f59e0b" : "none"}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="98" cy="44" r="6" fill="${isColor ? "#22c55e" : "none"}" stroke="${stroke}" stroke-width="1.5"/>
    <text x="480" y="49" text-anchor="middle" class="mono" font-size="13" fill="${muted}">cineme.vn / booking / showtime-204 • WEBSOCKET LIVE</text>

    <!-- Left Seat Map Area -->
    <path d="M 135 128 Q 375 88 615 128" fill="none" stroke="${screenStroke}" stroke-width="4" stroke-linecap="round"/>
    <text x="375" y="155" text-anchor="middle" class="mono" font-size="12" fill="${muted}" letter-spacing="4">SCREEN ARC • ROOM 03</text>
    ${seats}

    <!-- Right Booking Summary Sidebar -->
    <rect x="655" y="88" width="252" height="404" rx="8" fill="${bg}" stroke="${stroke}" stroke-width="1.6"/>
    <text x="675" y="122" class="serif" font-size="22" font-weight="bold" fill="${text}">Interstellar (IMAX)</text>
    <text x="675" y="146" class="mono" font-size="12" fill="${muted}">19:30 • Hall 03 • Da Nang</text>
    <line x1="675" y1="164" x2="887" y2="164" stroke="${stroke}" stroke-dasharray="4,4"/>
    <rect x="675" y="182" width="212" height="46" rx="6" fill="${isColor ? "#1e3a8a" : "#eceaf7"}" stroke="${stroke}" stroke-width="1.2"/>
    <text x="781" y="202" text-anchor="middle" class="mono" font-size="11" fill="${muted}">HOLD EXPIRES IN</text>
    <text x="781" y="220" text-anchor="middle" class="mono" font-size="16" font-weight="bold" fill="${text}">04:48 • ATOMIC LOCK</text>

    <text x="675" y="264" class="mono" font-size="12" fill="${muted}">SELECTED SEATS</text>
    <text x="675" y="288" class="sans" font-size="16" font-weight="bold" fill="${text}">C6, C7, D4 (VIP)</text>
    <text x="675" y="324" class="mono" font-size="12" fill="${muted}">TOTAL AMOUNT</text>
    <text x="675" y="352" class="sans" font-size="22" font-weight="bold" fill="${isColor ? "#38bdf8" : "#3d3b6e"}">360,000 VND</text>

    <!-- QR + VNPay Button -->
    <rect x="675" y="382" width="212" height="42" rx="6" fill="${isColor ? "#2563eb" : "#3d3b6e"}"/>
    <text x="781" y="408" text-anchor="middle" class="mono" font-size="13" font-weight="bold" fill="#ffffff">PAY VIA VNPAY →</text>
    <text x="781" y="456" text-anchor="middle" class="mono" font-size="11" fill="${muted}">HMAC-SHA512 • ZXING QR EMAIL</text>
  `;
}

function buildTourMockup(isColor) {
  const bg = isColor ? "#f8fafc" : "#f4f3f1";
  const card = isColor ? "#ffffff" : "#faf9f6";
  const stroke = isColor ? "#0f766e" : "#3d3b6e";
  const text = isColor ? "#0f172a" : "#3d3b6e";
  const muted = isColor ? "#64748b" : "#525266";
  const accent = isColor ? "#0d9488" : "#3d3b6e";
  return `
    <rect x="28" y="24" width="904" height="492" rx="10" fill="${card}" stroke="${stroke}" stroke-width="2"/>
    <line x1="28" y1="64" x2="932" y2="64" stroke="${stroke}" stroke-width="1.4"/>
    <text x="480" y="49" text-anchor="middle" class="mono" font-size="13" fill="${muted}">tour-api / spring-boot • JWT + RBAC REST ARCHITECTURE</text>
    <!-- Left API endpoints panel -->
    <rect x="56" y="92" width="420" height="396" rx="8" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/>
    <text x="80" y="128" class="mono" font-size="14" font-weight="bold" fill="${text}">RESTFUL API ENDPOINTS</text>
    ${[
      ["POST", "/api/auth/login", "JWT HS256"],
      ["GET", "/api/tours?city=DaNang", "Paginated"],
      ["POST", "/api/orders/book", "Transactional"],
      ["PUT", "/api/admin/tours/{id}", "ROLE_ADMIN"],
      ["GET", "/api/users/me/orders", "ROLE_USER"],
    ].map(([m, u, tag], idx) => {
      const y = 152 + idx * 62;
      return `
        <rect x="76" y="${y}" width="380" height="48" rx="6" fill="${card}" stroke="${stroke}" stroke-width="1.2"/>
        <rect x="86" y="${y + 11}" width="54" height="26" rx="4" fill="${accent}"/>
        <text x="113" y="${y + 29}" text-anchor="middle" class="mono" font-size="11" font-weight="bold" fill="#ffffff">${m}</text>
        <text x="152" y="${y + 29}" class="mono" font-size="12.5" fill="${text}">${u}</text>
        <text x="444" y="${y + 29}" text-anchor="end" class="mono" font-size="10.5" fill="${muted}">${tag}</text>
      `;
    }).join("")}
    <!-- Right Tour Cards -->
    <text x="510" y="122" class="serif" font-size="24" font-weight="bold" fill="${text}">Central Vietnam Tours</text>
    ${[
      ["Ba Na Hills & Golden Bridge", "1 Day • 1,250,000 VND"],
      ["Hoi An Ancient Town", "2 Days • 2,100,000 VND"],
      ["Son Tra & Marble Mountains", "1 Day • 890,000 VND"],
    ].map(([t, sub], idx) => {
      const y = 144 + idx * 116;
      return `
        <rect x="506" y="${y}" width="398" height="98" rx="8" fill="${bg}" stroke="${stroke}" stroke-width="1.4"/>
        <rect x="522" y="${y + 16}" width="84" height="66" rx="5" fill="${isColor ? "#ccfbf1" : "#e6e4ee"}" stroke="${stroke}" stroke-width="1.2"/>
        <text x="622" y="${y + 42}" class="serif" font-size="16.5" font-weight="bold" fill="${text}">${t}</text>
        <text x="622" y="${y + 68}" class="mono" font-size="12.5" fill="${muted}">${sub}</text>
      `;
    }).join("")}
  `;
}

function buildFashionMockup(isColor) {
  const bg = isColor ? "#fdf2f8" : "#f4f3f1";
  const card = isColor ? "#ffffff" : "#faf9f6";
  const stroke = isColor ? "#9d174d" : "#3d3b6e";
  const text = isColor ? "#18181b" : "#3d3b6e";
  const muted = isColor ? "#71717a" : "#525266";
  const accent = isColor ? "#be185d" : "#3d3b6e";
  return `
    <rect x="28" y="24" width="904" height="492" rx="10" fill="${card}" stroke="${stroke}" stroke-width="2"/>
    <line x1="28" y1="64" x2="932" y2="64" stroke="${stroke}" stroke-width="1.4"/>
    <text x="480" y="49" text-anchor="middle" class="mono" font-size="13" fill="${muted}">fashion-store • SPRING BOOT + REACTJS + TAILWIND CSS</text>
    <!-- Hero Banner -->
    <rect x="56" y="88" width="848" height="132" rx="8" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/>
    <text x="92" y="142" class="serif" font-size="34" fill="${text}">Autumn Minimalist Collection</text>
    <text x="92" y="172" class="mono" font-size="13" fill="${muted}">CATALOG • AUTHENTICATION • ORDER PIPELINE</text>
    <rect x="720" y="132" width="150" height="42" rx="4" fill="${accent}"/>
    <text x="795" y="158" text-anchor="middle" class="mono" font-size="12.5" font-weight="bold" fill="#ffffff">SHOP NOW →</text>
    <!-- 3 Product Cards -->
    ${[
      ["Linen Overshirt", "490,000 VND"],
      ["Tailored Wool Coat", "1,290,000 VND"],
      ["Selvedge Denim", "750,000 VND"],
    ].map(([t, p], idx) => {
      const x = 56 + idx * 290;
      return `
        <rect x="${x}" y="246" width="268" height="244" rx="8" fill="${card}" stroke="${stroke}" stroke-width="1.5"/>
        <rect x="${x + 16}" y="262" width="236" height="148" rx="5" fill="${bg}" stroke="${stroke}" stroke-width="1.2"/>
        <text x="${x + 16}" y="438" class="serif" font-size="20" font-weight="bold" fill="${text}">${t}</text>
        <text x="${x + 16}" y="466" class="mono" font-size="13" fill="${muted}">${p}</text>
      `;
    }).join("")}
  `;
}

renderSvgToPng("mockup-cinema.png", 960, 540, buildCinemaMockup(false), "#f4f3f1");
renderSvgToPng("mockup-cinema-color.png", 960, 540, buildCinemaMockup(true), "#0f172a");
renderSvgToPng("mockup-tour.png", 960, 540, buildTourMockup(false), "#f4f3f1");
renderSvgToPng("mockup-tour-color.png", 960, 540, buildTourMockup(true), "#f8fafc");
renderSvgToPng("mockup-fashion.png", 960, 540, buildFashionMockup(false), "#f4f3f1");
renderSvgToPng("mockup-fashion-color.png", 960, 540, buildFashionMockup(true), "#fdf2f8");

// 5. Da Nang Dragon Bridge (Cầu Rồng) architectural indigo-ink skyline footer banner!
renderSvgToPng("danang-dragon-bridge.png", 1400, 320, `
  <g fill="none" stroke="#3d3b6e" stroke-linecap="round" stroke-linejoin="round">
    <!-- Subtle distant Son Tra / Da Nang skyline -->
    <path d="M 40 235 L 120 190 L 210 215 L 310 175 L 410 235" stroke-width="1.2" stroke-opacity="0.35"/>
    <!-- Da Nang city silhouettes -->
    <path d="M 90 235 L 90 175 L 125 175 L 125 235 M 140 235 L 140 148 L 178 148 L 178 235 M 192 235 L 192 162 L 222 162 L 222 235" stroke-width="1.3" stroke-opacity="0.45"/>
    <path d="M 1160 235 L 1160 155 L 1196 155 L 1196 235 M 1212 235 L 1212 128 L 1254 128 L 1254 235 M 1270 235 L 1270 170 L 1310 170 L 1310 235" stroke-width="1.3" stroke-opacity="0.45"/>

    <!-- Bridge deck -->
    <line x1="30" y1="235" x2="1370" y2="235" stroke-width="2.4"/>
    <line x1="30" y1="243" x2="1370" y2="243" stroke-width="1.3"/>

    <!-- Bridge piers -->
    <rect x="240" y="243" width="18" height="44" stroke-width="1.8"/>
    <rect x="520" y="243" width="18" height="44" stroke-width="1.8"/>
    <rect x="860" y="243" width="18" height="44" stroke-width="1.8"/>
    <rect x="1140" y="243" width="18" height="44" stroke-width="1.8"/>

    <!-- Iconic undulating Dragon Bridge (Cầu Rồng) steel arches -->
    <path d="M 160 235 Q 250 155 360 185 T 560 120 T 760 175 T 960 128 T 1140 178" stroke-width="4.2"/>
    <path d="M 160 235 Q 250 168 360 196 T 560 134 T 760 188 T 960 142 T 1140 190" stroke-width="2"/>

    <!-- Vertical suspension cables along dragon arches -->
    ${Array.from({ length: 32 }, (_, i) => {
      const x = 200 + i * 30;
      const topY = 152 + Math.sin(i * 0.48) * 32;
      return `<line x1="${x}" y1="${topY}" x2="${x}" y2="235" stroke-width="0.95" stroke-opacity="0.65"/>`;
    }).join("")}

    <!-- Stylized Dragon Head (right side facing East Sea) -->
    <path d="M 1140 178 C 1170 155, 1202 152, 1228 164 C 1215 178, 1205 186, 1185 188 L 1222 198 C 1196 206, 1168 202, 1140 190" stroke-width="2.4" fill="#faf9f6"/>
    <path d="M 1172 158 L 1164 136 M 1188 156 L 1186 134" stroke-width="1.8"/>
    <circle cx="1196" cy="168" r="3" fill="#3d3b6e"/>

    <!-- Stylized Dragon Tail (left side) -->
    <path d="M 160 235 C 138 205, 122 182, 102 178 C 118 198, 125 215, 132 235" stroke-width="2.2"/>

    <!-- Han River gentle ink reflections -->
    <path d="M 120 278 Q 220 270 320 278 T 520 278 T 720 278 T 920 278 T 1120 278 T 1300 278" stroke-width="1.2" stroke-opacity="0.5"/>
    <path d="M 220 296 Q 360 289 500 296 T 780 296 T 1060 296 T 1240 296" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="18,12"/>
  </g>
`);

fs.rmSync(tmpDir, { recursive: true, force: true });
console.log("All placeholder PNGs generated successfully!");
