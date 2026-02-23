import { https } from 'node:https';
import { fs } from 'node:fs';
import { path } from 'node:path';

const MEALS_DIR = './public/images/meals';
const HEALTHY_DIR = './public/images/healthy';

const dirs = [MEALS_DIR, HEALTHY_DIR];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const images = [
  // Meals
  { name: 'chicken-rice.jpg', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'salmon-sweetpotato.jpg', url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'steak-broccoli.jpg', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'chicken-pasta.jpg', url: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'kofta-rice.jpg', url: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'shrimp-quinoa.jpg', url: 'https://images.unsplash.com/photo-1535400255456-984241443b29?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'curry-brownrice.jpg', url: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'fish-veggies.jpg', url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'oats-fruits.jpg', url: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'protein-pancakes.jpg', url: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'greek-yogurt-berries.jpg', url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  { name: 'hummus-veggies.jpg', url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop', dir: MEALS_DIR },
  // Healthy Lifestyle
  { name: 'hero.jpg', url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop', dir: HEALTHY_DIR },
  { name: 'how-it-works.jpg', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop', dir: HEALTHY_DIR },
  { name: 'fresh-ingredients.jpg', url: 'https://images.unsplash.com/photo-1542223175-75bc4ed971b9?q=80&w=1200&auto=format&fit=crop', dir: HEALTHY_DIR },
  { name: 'eco-packaging.jpg', url: 'https://images.unsplash.com/photo-1605600611284-195205ef7e8c?q=80&w=1200&auto=format&fit=crop', dir: HEALTHY_DIR },
];

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        const fileStream = fs.createWriteStream(dest);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Downloaded: ${dest}`);
          resolve();
        });
      } else {
        reject(new Error(`Failed to download: ${res.statusCode}`));
      }
    }).on('error', reject);
  });
}

async function setup() {
  console.log('Starting image download...');
  for (const img of images) {
    const dest = `${img.dir}/${img.name}`;
    try {
      await downloadImage(img.url, dest);
    } catch (err) {
      console.error(`Error downloading ${img.name}:`, err.message);
    }
  }
  console.log('Image setup complete.');
}

setup();
