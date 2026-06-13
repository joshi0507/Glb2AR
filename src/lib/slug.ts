import slugify from "slugify";

/**
 * Generates a URL-safe slug from a filename.
 * e.g. "Paneer Tikka Pizza.glb" → "paneer-tikka-pizza"
 */
export function generateSlug(filename: string): string {
  // Remove extension
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");

  return slugify(nameWithoutExt, {
    lower: true,
    strict: true,   // removes special characters
    trim: true,
  });
}

/**
 * Given a base slug and a list of existing slugs, returns a unique variant.
 * e.g. "pizza" → "pizza-2" if "pizza" already exists
 */
export function makeUniqueSlug(
  baseSlug: string,
  existingSlugs: string[]
): string {
  if (!existingSlugs.includes(baseSlug)) return baseSlug;

  let counter = 2;
  while (existingSlugs.includes(`${baseSlug}-${counter}`)) {
    counter++;
  }
  return `${baseSlug}-${counter}`;
}
