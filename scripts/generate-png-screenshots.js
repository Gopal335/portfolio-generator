/*
  Converts all SVG files in the screenshots directory to PNGs.
  Requires 'sharp' as a dependency.
*/
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const screenshotsDir = path.resolve(__dirname, '..', 'screenshots');

async function convertSvgsToPng() {
  if (!fs.existsSync(screenshotsDir)) {
    console.error('screenshots directory not found');
    process.exit(1);
  }

  const files = fs.readdirSync(screenshotsDir).filter((f) => f.toLowerCase().endsWith('.svg'));
  if (files.length === 0) {
    console.log('No SVG files found to convert.');
    return;
  }

  console.log(`Found ${files.length} SVG file(s). Converting to PNG...`);

  for (const file of files) {
    const svgPath = path.join(screenshotsDir, file);
    const base = file.replace(/\.svg$/i, '');
    const pngPath = path.join(screenshotsDir, `${base}.png`);

    try {
      const svgBuffer = fs.readFileSync(svgPath);
      // Attempt to extract width/height from SVG for crisp output; fallback to 1600x900
      let width = 1600;
      let height = 900;
      const svgText = svgBuffer.toString('utf8');
      const widthMatch = svgText.match(/width="(\d+)"/);
      const heightMatch = svgText.match(/height="(\d+)"/);
      if (widthMatch) width = parseInt(widthMatch[1], 10);
      if (heightMatch) height = parseInt(heightMatch[1], 10);

      await sharp(svgBuffer, { density: 300 })
        .resize({ width, height, fit: 'cover' })
        .png({ compressionLevel: 9 })
        .toFile(pngPath);

      console.log(`✔ Converted: ${file} → ${path.basename(pngPath)}`);
    } catch (err) {
      console.error(`✖ Failed to convert ${file}:`, err.message);
    }
  }

  console.log('Conversion complete.');
}

convertSvgsToPng();



