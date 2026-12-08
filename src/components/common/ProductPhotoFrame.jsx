import React, { useState, useEffect } from 'react';
import { resolveProductImageUrl } from '../../config';

const FALLBACK_PRODUCT_IMAGE = '/images/05_shop_product_card_1.jpg';

/**
 * Studio-grade Product Photo Frame that guarantees full model visibility (head-to-toe)
 * with zero cropping, using a soft blurred ambient backdrop + crisp object-contain foreground.
 */
export const ProductPhotoFrame = ({
  src,
  alt = 'SAISAA Creation',
  theme = 'light',
  loading = 'lazy',
  className = '',
  imgClassName = 'group-hover:scale-[1.03] transition-transform duration-700 ease-out',
  fallback = FALLBACK_PRODUCT_IMAGE,
}) => {
  const resolvedInitial = resolveProductImageUrl(src, fallback);
  const [imgSrc, setImgSrc] = useState(resolvedInitial);

  useEffect(() => {
    setImgSrc(resolveProductImageUrl(src, fallback));
  }, [src, fallback]);

  const handleError = () => {
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    }
  };

  const bgClass = theme === 'dark' ? 'bg-[#071F17]' : 'bg-[#F7F3EB]';

  return (
    <div className={`relative w-full h-full overflow-hidden ${bgClass} ${className}`}>
      {/* Soft ambient blurred backdrop so varying image aspect ratios blend seamlessly */}
      <img
        src={imgSrc}
        alt=""
        aria-hidden="true"
        loading={loading}
        decoding="async"
        onError={handleError}
        className={`absolute inset-0 w-full h-full object-cover object-top scale-110 blur-2xl pointer-events-none select-none ${
          theme === 'dark' ? 'opacity-25' : 'opacity-35'
        }`}
      />

      {/* Full-frame foreground model image (zero head or hem cropping) */}
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        onError={handleError}
        className={`relative z-[1] w-full h-full object-contain object-center ${imgClassName}`}
      />
    </div>
  );
};
