// Renders the static OG image: node scripts/make-og.mjs
import sharp from "sharp";

const leaves = [];
let s = 7;
const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const cols = ["#6ab42d", "#3f7d14", "#d6004f", "#4b2e83", "#6ab42d"];
for (let i = 0; i < 70; i++) {
  const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 215;
  const x = 925 + Math.cos(a) * r * 1.0, y = 250 + Math.sin(a) * r * 0.85;
  leaves.push(`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="19" ry="10" fill="${cols[i % 5]}" stroke="#17141f" stroke-width="2.5" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#f5efe3"/>
<rect width="1200" height="18" fill="#17141f"/><rect width="640" height="18" fill="#6ab42d"/>
<path d="M925 560 C925 470 915 410 925 330" stroke="#17141f" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M925 420 L870 360 M925 395 L985 330 M925 350 L890 300" stroke="#17141f" stroke-width="9" fill="none" stroke-linecap="round"/>
${leaves.join("")}
<rect x="60" y="70" width="330" height="44" fill="#17141f"/>
<text x="78" y="101" font-family="Courier New, monospace" font-size="22" fill="#f5efe3" letter-spacing="3">KIIT · BHUBANESWAR</text>
<text x="60" y="270" font-family="Georgia, serif" font-weight="bold" font-size="112" fill="#17141f" letter-spacing="-4">Kamakshi</text>
<text x="60" y="370" font-family="Georgia, serif" font-weight="bold" font-size="76" fill="#4b2e83" letter-spacing="-2">&amp; HeForShe</text>
<text x="60" y="450" font-family="Georgia, serif" font-style="italic" font-size="38" fill="#d6004f">Rooted in respect. Reaching together.</text>
<text x="60" y="510" font-family="Arial, sans-serif" font-size="26" fill="#17141f">A student society for gender equality.</text>
<rect x="60" y="545" width="230" height="52" fill="#d6004f" stroke="#17141f" stroke-width="3"/>
<text x="84" y="580" font-family="Arial, sans-serif" font-weight="bold" font-size="24" fill="#f5efe3">Become an ally</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ palette: true, colors: 48, compressionLevel: 9, effort: 10 }).toFile("src/app/opengraph-image.png");
(await import("node:fs")).copyFileSync("src/app/opengraph-image.png", "src/app/twitter-image.png");
