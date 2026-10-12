const { Jimp } = require("jimp");

async function main() {
  const image = await Jimp.read("public/Logo/freenow.jpeg");

  image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
    const r = this.bitmap.data[idx + 0];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    
    // If the pixel is very close to white, make it transparent
    if (r > 240 && g > 240 && b > 240) {
      this.bitmap.data[idx + 3] = 0; // Set alpha to 0
    }
  });

  await image.write("public/Logo/freenow.png");
  console.log("Converted successfully!");
}

main().catch(console.error);
