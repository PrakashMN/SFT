import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const inputDir = path.resolve(process.cwd(), 'public/images');
if (!fs.existsSync(inputDir)) {
  console.error(`Directory not found: ${inputDir}`);
  process.exit(1);
}

const files = fs.readdirSync(inputDir).filter(file => file.endsWith('.png'));
console.log(`Starting image optimization for ${files.length} PNG files in ${inputDir}...`);

async function optimize() {
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(inputDir, file.replace('.png', '.webp'));
    
    let pipeline = sharp(inputPath);
    const metadata = await pipeline.metadata();
    
    // Maintain high fidelity while bounding oversized hero/amenities imagery
    if (file.startsWith('SF') && metadata.width && metadata.width > 1920) {
      pipeline = pipeline.resize({ width: 1920, withoutEnlargement: true });
    } else if (file.startsWith('AME') && metadata.width && metadata.width > 1440) {
      pipeline = pipeline.resize({ width: 1440, withoutEnlargement: true });
    }
    // Floor plans (2BHK, 3BHK, 4BHK) preserve full verbatim resolution for technical clarity
    
    await pipeline
      .webp({ quality: 85, effort: 6 })
      .toFile(outputPath);
      
    const inSize = (fs.statSync(inputPath).size / (1024 * 1024)).toFixed(2);
    const outSize = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2);
    console.log(`Optimized ${file}: ${inSize}MB -> ${outSize}MB (WebP)`);
  }
  console.log('Image optimization pipeline completed successfully!');
}

optimize().catch(err => {
  console.error('Error optimizing images:', err);
  process.exit(1);
});
