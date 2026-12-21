/**
 * Determines whether a product belongs to the Sarees category
 * (for which garment size selection & size charts are omitted).
 */
export const isSareeProduct = (product) => {
  if (!product) return false;
  const cat = (
    typeof product.category === 'string'
      ? product.category
      : product.category?.name || ''
  ).toLowerCase();
  const sub = (
    typeof product.subCategory === 'string'
      ? product.subCategory
      : product.subCategory?.name || ''
  ).toLowerCase();
  const pid = String(product.customId || product.id || product._id || '').toLowerCase();

  return cat.includes('saree') || sub.includes('saree') || pid.startsWith('saisaa-saree');
};

/**
 * Returns the default cart size identifier for quick-add flows.
 */
export const getDefaultCartSize = (product) => {
  if (isSareeProduct(product)) return 'Standard';
  return (Array.isArray(product?.sizes) && product.sizes[0]) || 'Standard';
};
