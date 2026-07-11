const Jimp = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('C:\\Users\\rahul\\.gemini\\antigravity-ide\\brain\\10c6ce9a-71d4-4432-baf3-a26bf40fe359\\media__1783774635031.png');

    const targetR = 34;
    const targetG = 197;
    const targetB = 94;

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red   = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue  = this.bitmap.data[idx + 2];
      const alpha = this.bitmap.data[idx + 3];

      if (red > 210 && green > 210 && blue > 210) {
        this.bitmap.data[idx + 3] = 0;
      } else {
        const brightness = (red + green + blue) / 3;
        this.bitmap.data[idx + 0] = targetR;
        this.bitmap.data[idx + 1] = targetG;
        this.bitmap.data[idx + 2] = targetB;
        
        if (brightness > 120 && brightness <= 210) {
           const newAlpha = Math.max(0, 255 - ((brightness - 120) * (255 / 90)));
           this.bitmap.data[idx + 3] = newAlpha;
        }
      }
    });

    await image.writeAsync('..\\public\\novaverse-logo.png');
    console.log('Successfully processed logo and saved to public/novaverse-logo.png');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

processImage();
