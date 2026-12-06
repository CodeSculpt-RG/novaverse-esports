/* eslint-disable @typescript-eslint/no-require-imports -- This standalone script runs as CommonJS. */
const Jimp = require("jimp");
const path = require("path");

async function cropImage() {
  try {
    const imagePath = path.join(__dirname, "public", "novaverse-logo.png");
    console.log("Reading image...", imagePath);
    const image = await Jimp.read(imagePath);
    
    // We want to crop the left side by a few pixels
    // since the line appears on the left in the screenshot.
    // The screenshot shows a very thin line, maybe 1-2 pixels wide on the far left.
    // Let's crop 4 pixels from the left and 4 pixels from the right to keep it centered.
    // Alternatively, we can use Jimp's autocrop if the line is surrounded by transparency,
    // but the line might be solid.
    
    // Let's just crop 5 pixels from left, right, top, bottom.
    // Actually, if we just crop the left side, it shifts the center.
    // Better to crop 5 pixels from all sides.
    console.log("Original width:", image.bitmap.width, "height:", image.bitmap.height);
    
    // Let's use autoCrop with a small tolerance if the edge is a faint line
    // or manually crop 2% from all sides
    const cropX = Math.floor(image.bitmap.width * 0.05);
    const cropY = Math.floor(image.bitmap.height * 0.05);
    const cropW = image.bitmap.width - (cropX * 2);
    const cropH = image.bitmap.height - (cropY * 2);
    
    image.crop(cropX, cropY, cropW, cropH);
    console.log("New width:", cropW, "height:", cropH);
    await image.writeAsync(imagePath);
    console.log("Successfully cropped logo.");
    console.log("Successfully cropped logo.");
  } catch (err) {
    console.error("Error cropping image:", err);
  }
}

cropImage();
