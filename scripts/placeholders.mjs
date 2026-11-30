import { mkdirSync, writeFileSync } from "fs";

mkdirSync("public/images/trader", { recursive: true });
mkdirSync("public/images/trading", { recursive: true });
mkdirSync("public/images/testimonials", { recursive: true });

function frame(width, height, title, note) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#10151D"/>
  <rect x="28" y="28" width="${width - 56}" height="${height - 56}" fill="none" stroke="#D6AE62" stroke-opacity="0.55"/>
  <path d="M28 92 V28 H92" fill="none" stroke="#F2D49A" stroke-opacity="0.8"/>
  <path d="M${width - 28} ${height - 92} V${height - 28} H${width - 92}" fill="none" stroke="#F2D49A" stroke-opacity="0.8"/>
  <text x="${width / 2}" y="${height / 2 - 16}" text-anchor="middle" fill="#D6AE62" font-family="Arial, sans-serif" font-size="22" letter-spacing="5">${title}</text>
  <text x="${width / 2}" y="${height / 2 + 24}" text-anchor="middle" fill="#A7B0BD" font-family="Arial, sans-serif" font-size="16">${note}</text>
</svg>`;
}

writeFileSync("public/images/trader/hero-portrait.svg", frame(800, 1000, "CLIENT PHOTOGRAPH", "Hero portrait placeholder"));
writeFileSync("public/images/trader/about-portrait.svg", frame(800, 1000, "CLIENT PHOTOGRAPH", "About portrait placeholder"));
for (let index = 1; index <= 4; index += 1) {
  writeFileSync(
    `public/images/trading/record-0${index}.svg`,
    frame(1600, 1000, "SCREENSHOT PLACEHOLDER", "Not a trading record"),
  );
}
writeFileSync("public/images/testimonials/.gitkeep", "");
