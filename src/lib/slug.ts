export function generateSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Why a recipe can't be saved with this name, or null if it can.
 * A name needs at least one letter or number, otherwise the slug
 * (the recipe's web address) comes out empty.
 */
export function nameError(name: string): string | null {
  if (!name.trim()) return "Please enter a name before saving.";
  if (!generateSlug(name)) {
    return "The name needs at least one letter (A-Z) or number.";
  }
  return null;
}
