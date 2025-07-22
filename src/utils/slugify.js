import slugify from 'slugify';

export function generateSlug(text) {
  const slug = slugify(text, {
    lower: true,
    strict: true,
    locale: 'en'
  });
  // Fallback if slugify returns empty​​​​​​
  if (!slug) {
    return `product-${Date.now()}`;
  }
  return slug;
}
