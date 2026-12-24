/**
 * Centralized Illustration Asset Registry for CreateForge AI
 *
 * Drop your custom Ghibli-inspired or hand-painted illustrations directly into
 * `client/src/assets/illustrations/` using any of the supported filenames below
 * (.webp, .png, .jpg, .jpeg, or .gif). Vite will automatically detect and load
 * them with zero extra imports or code changes.
 *
 * Expected asset keys:
 * - hero-illustration          (16:10 / 4:3 hero artwork)
 * - imagine-scene              (4:3 floating clouds / landscape scene)
 * - creative-workspace         (4:3 cozy creative desk / studio scene)
 * - ai-visual-generation       (16:9 wide magical visual synthesis scene)
 * - creative-world             (16:7 panoramic creative universe banner)
 * - feature-article            (16:10 article studio artwork)
 * - feature-image              (16:10 image generator artwork)
 * - feature-background-remover (16:10 background cutout artwork)
 */

const assetModules = import.meta.glob('./*.{webp,png,jpg,jpeg,gif,avif}', {
  eager: true,
  import: 'default',
});

/**
 * Look up an illustration URL by base name (extension-agnostic).
 * Prefers .webp, then .gif, .png, .avif, .jpg, .jpeg.
 */
export function getIllustration(baseName) {
  const extensions = ['webp', 'gif', 'png', 'avif', 'jpg', 'jpeg'];
  for (const ext of extensions) {
    const key = `./${baseName}.${ext}`;
    if (assetModules[key]) {
      return assetModules[key];
    }
  }
  return null;
}

export const ILLUSTRATION_SLOTS = {
  hero: {
    key: 'hero-illustration',
    filename: 'hero-illustration.webp',
    label: 'Hero Creative Universe',
    hint: 'Hand-painted anime-inspired creative landscape & floating studio',
    aspect: 'aspect-[16/10]',
  },
  imagine: {
    key: 'imagine-scene',
    filename: 'imagine-scene.webp',
    label: 'Imagine — Scenic Landscape',
    hint: 'Rolling sunlit hills, soft clouds, stars & tranquil horizon',
    aspect: 'aspect-[4/3]',
  },
  create: {
    key: 'creative-workspace',
    filename: 'creative-workspace.webp',
    label: 'Create — Cozy Studio Desk',
    hint: 'Warm sunlit desk with floating notes, books & glowing pen',
    aspect: 'aspect-[4/3]',
  },
  visualize: {
    key: 'ai-visual-generation',
    filename: 'ai-visual-generation.webp',
    label: 'Visualize — Floating Gallery',
    hint: 'Luminous canvases blooming into sky & pastel clouds',
    aspect: 'aspect-[16/9]',
  },
  world: {
    key: 'creative-world',
    filename: 'creative-world.webp',
    label: 'CreateForge Experience World',
    hint: 'Panoramic creative realm connecting writing, art & polish',
    aspect: 'aspect-[16/7]',
  },
  featureArticle: {
    key: 'feature-article',
    filename: 'feature-article.webp',
    label: 'AI Article Generator',
    hint: 'Open journal & glowing ink pages',
    aspect: 'aspect-[16/10]',
  },
  featureImage: {
    key: 'feature-image',
    filename: 'feature-image.webp',
    label: 'AI Image Generator',
    hint: 'Magical paintbrush casting violet & cyan light',
    aspect: 'aspect-[16/10]',
  },
  featureBgRemover: {
    key: 'feature-background-remover',
    filename: 'feature-background-remover.webp',
    label: 'Background Remover',
    hint: 'Crisp subject lifting cleanly off a painted backdrop',
    aspect: 'aspect-[16/10]',
  },
};
