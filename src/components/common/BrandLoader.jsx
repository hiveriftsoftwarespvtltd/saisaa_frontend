import React, { useEffect, useState } from 'react';

/**
 * Branded SAISAA Initial Boot Splash Loader
 * Appears smoothly on first website entry and fades out once mounted & ready.
 */
export const InitialBrandLoader = () => {
  const [fadingOut, setFadingOut] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    let fadeTimer;
    let removeTimer;

    const triggerDismiss = () => {
      fadeTimer = setTimeout(() => {
        setFadingOut(true);
        removeTimer = setTimeout(() => {
          setUnmounted(true);
        }, 420);
      }, 450);
    };

    if (document.readyState === 'complete') {
      triggerDismiss();
    } else {
      window.addEventListener('load', triggerDismiss, { once: true });
      // Fallback cap so slow third-party assets never stall entry
      const safetyTimer = setTimeout(triggerDismiss, 1400);
      return () => {
        window.removeEventListener('load', triggerDismiss);
        clearTimeout(safetyTimer);
        clearTimeout(fadeTimer);
        clearTimeout(removeTimer);
      };
    }

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[9998] bg-[#061A13] flex flex-col items-center justify-center px-6 text-center transition-opacity duration-400 ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading SAISAA Atelier"
    >
      {/* Subtle golden radial glow */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.14),_transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center space-y-5">
        {/* Dual Rotating Royal Crest Spinner */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37] animate-spin" />
          <div className="absolute inset-2 rounded-full border border-[#F7E7BE]/20 border-b-[#F7E7BE]/80 animate-spin-reverse" />
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-[#D4AF37]/70 shadow-[0_0_24px_rgba(212,175,55,0.35)] bg-[#09231A]">
            <img
              src="/saisaa-logo.jpg"
              alt="Saisaa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <p
            className="text-2xl sm:text-3xl font-bold tracking-[0.28em] text-[#F7E7BE] uppercase pl-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            SAISAA
          </p>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]/85 font-semibold">
            Heritage Luxury Atelier
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Reusable Brand Loader for Sections, Inline Buttons & Modals
 */
export const BrandLoader = ({
  variant = 'section',
  theme = 'light',
  label = 'Curating Royal Creations...',
  sublabel = '',
  className = '',
}) => {
  if (variant === 'inline') {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`} role="status">
        <span className="w-3.5 h-3.5 rounded-full border-2 border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin shrink-0" />
        {label && <span className="text-xs font-medium">{label}</span>}
      </span>
    );
  }

  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col items-center justify-center py-14 px-6 text-center space-y-4 ${
        isDark ? 'text-[#FAF7F2]' : 'text-stone-800'
      } ${className}`}
      role="status"
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div
          className={`absolute inset-0 rounded-full border-2 animate-spin ${
            isDark
              ? 'border-[#D4AF37]/20 border-t-[#D4AF37]'
              : 'border-[#09231A]/15 border-t-[#09231A]'
          }`}
        />
        <div className="absolute inset-1.5 rounded-full border border-[#D4AF37]/35 border-b-[#D4AF37] animate-spin-reverse" />
        <span className="text-[#D4AF37] text-xs font-serif font-bold">✦</span>
      </div>
      <div className="space-y-1">
        <p
          className={`font-serif text-sm sm:text-base font-semibold tracking-wide ${
            isDark ? 'text-[#F7E7BE]' : 'text-[#09231A]'
          }`}
        >
          {label}
        </p>
        {sublabel && (
          <p className={`text-xs ${isDark ? 'text-[#F7E7BE]/70' : 'text-stone-500'}`}>
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
};

/**
 * Single Luxury Product Card Skeleton
 */
export const ProductCardSkeleton = ({ theme = 'light', aspect = 'aspect-[3/4]' }) => {
  const isDark = theme === 'dark';
  const shimmerClass = isDark ? 'saisaa-shimmer-dark' : 'saisaa-shimmer';

  return (
    <div
      className={`rounded-2xl overflow-hidden border p-3 space-y-3.5 ${
        isDark
          ? 'bg-[#0E2F23] border-[#D4AF37]/25'
          : 'bg-white border-[#E6DEC8]/90 shadow-2xs'
      }`}
      aria-hidden="true"
    >
      <div className={`w-full ${aspect} rounded-xl ${shimmerClass}`} />
      <div className="space-y-2 px-1 pb-1">
        <div className={`h-2.5 w-1/3 rounded-full ${shimmerClass}`} />
        <div className={`h-4 w-4/5 rounded-md ${shimmerClass}`} />
        <div className="flex items-center justify-between pt-1">
          <div className={`h-4 w-24 rounded-md ${shimmerClass}`} />
          <div className={`h-7 w-7 rounded-full ${shimmerClass}`} />
        </div>
      </div>
    </div>
  );
};

/**
 * Responsive Product Grid Skeleton
 */
export const ProductGridSkeleton = ({
  count = 6,
  theme = 'light',
  cols = 3,
  aspect = 'aspect-[3/4]',
}) => {
  const gridClass =
    cols === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid ${gridClass} gap-6 sm:gap-8`} role="status" aria-label="Loading products">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} theme={theme} aspect={aspect} />
      ))}
    </div>
  );
};

/**
 * Product Details Page Skeleton
 */
export const ProductDetailsSkeleton = () => (
  <div
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12"
    role="status"
    aria-label="Loading creation details"
  >
    <div className="h-4 w-56 saisaa-shimmer rounded-md" />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
        <div className="flex md:flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-16 h-20 sm:w-20 sm:h-26 rounded-xl saisaa-shimmer" />
          ))}
        </div>
        <div className="flex-1 aspect-[3/4] rounded-2xl saisaa-shimmer" />
      </div>
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <div className="h-4 w-28 saisaa-shimmer rounded-md" />
          <div className="h-8 w-3/4 saisaa-shimmer rounded-lg" />
          <div className="h-6 w-36 saisaa-shimmer rounded-md" />
        </div>
        <div className="h-24 saisaa-shimmer rounded-xl" />
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-14 saisaa-shimmer rounded-xl" />
          ))}
        </div>
        <div className="h-12 saisaa-shimmer rounded-xl" />
        <div className="h-12 saisaa-shimmer rounded-xl" />
      </div>
    </div>
  </div>
);

/**
 * Account Orders List Skeleton
 */
export const OrdersListSkeleton = ({ count = 2 }) => (
  <div className="space-y-3" role="status" aria-label="Loading orders">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-5 flex items-center gap-4"
      >
        <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl saisaa-shimmer shrink-0" />
        <div className="flex-1 space-y-2.5">
          <div className="h-3 w-36 saisaa-shimmer rounded" />
          <div className="h-4 w-56 saisaa-shimmer rounded" />
          <div className="h-3 w-32 saisaa-shimmer rounded" />
          <div className="h-4 w-20 saisaa-shimmer rounded" />
        </div>
      </div>
    ))}
  </div>
);
