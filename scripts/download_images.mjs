import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const products = [
  { id: "p1", prompt: "A delicious premium soft serve ice cream cone with various toppings, professional food photography, simple light background" },
  { id: "p2", prompt: "A delicious vanilla swirl soft serve ice cream cone, professional food photography, simple light background" },
  { id: "p3", prompt: "A fresh flaky chocolate croissant with melted dark chocolate, professional food photography, simple light background" },
  { id: "p4", prompt: "A fresh baked whole wheat bread loaf, healthy, professional food photography, simple light background" },
  { id: "p5", prompt: "A soft pull-apart bread roll filled with chocolate and cheese, Indonesian roti kasur, professional food photography, simple light background" },
  { id: "p6", prompt: "A delicious mini personal size pepperoni pizza with melted mozzarella cheese, professional food photography, simple light background" },
  { id: "p7", prompt: "A delicious mini personal size BBQ chicken pizza with melted cheese, professional food photography, simple light background" },
  { id: "p8", prompt: "A slice of premium birthday cake with colourful sprinkles, professional food photography, simple light background" },
  { id: "p9", prompt: "A delicious slice of red velvet cake with cream cheese frosting, professional food photography, simple light background" },
  { id: "p10", prompt: "A delicious slice of classic tiramisu cake with cocoa powder dusting, professional food photography, simple light background" },
  { id: "p11", prompt: "A thick chocolate milkshake in a glass with whipped cream and chocolate drizzle, professional food photography, simple light background" },
  { id: "p12", prompt: "A sweet strawberry milkshake in a glass, professional food photography, simple light background" }
];

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  const outputDir = path.join(__dirname, '..', 'public', 'images', 'products');
  
  console.log('Downloading images to', outputDir);
  
  for (const product of products) {
    const encodedPrompt = encodeURIComponent(product.prompt);
    // Add a seed to get consistent images and avoid caching issues if we want different ones
    const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=600&height=400&nologo=true&seed=123`;
    const dest = path.join(outputDir, `${product.id}.jpg`);
    
    console.log(`Downloading ${product.id}.jpg...`);
    try {
      await downloadImage(url, dest);
      console.log(`Successfully downloaded ${product.id}.jpg`);
    } catch (e) {
      console.error(`Failed to download ${product.id}:`, e);
    }
  }
  
  console.log('Done!');
}

main();
