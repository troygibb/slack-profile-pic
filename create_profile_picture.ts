import sharp from "sharp";
import * as path from "path";

export async function createProfilePicture(outputPath: string): Promise<string> {
  const resolvedPath = path.resolve(outputPath);
  const size = 1024;

  const bg = "#E8EEF3";
  const fg = "#1A4B7A";

  // Slack-style default avatar with head tilted to the right
  const svg = `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" fill="${bg}"/>
    <!-- Head (offset to left for tilt look) -->
    <circle cx="380" cy="340" r="210" fill="${fg}"/>
    <!-- Body (clipped at bottom) -->
    <ellipse cx="512" cy="900" rx="380" ry="300" fill="${fg}"/>
  </svg>`;

  const image = Buffer.from(svg);

  await sharp(image).png().toFile(resolvedPath);

  return resolvedPath;
}

if (require.main === module) {
  const outputPath = process.argv[2] || "profile.png";

  createProfilePicture(outputPath)
    .then((p) => console.log(`Created profile picture: ${p}`))
    .catch((err) => {
      console.error("Error:", err.message);
      process.exit(1);
    });
}
