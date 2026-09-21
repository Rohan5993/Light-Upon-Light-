import logoLul from "./images/logov2.png";

/** Default chrome mark size (header left, footer). Smaller on mobile/tablet. */
export const BRAND_LOGO_WIDTH = 187;
export const BRAND_LOGO_HEIGHT = 80;
export const brandLogoClassName =
  "h-10 w-[118px] max-w-[118px] sm:h-11 sm:w-[132px] sm:max-w-[132px] lg:h-20 lg:w-[187px] lg:max-w-[187px] object-contain object-left bg-transparent";

/** Compact size when the mark sits in the centered scrolled nav. */
export const BRAND_LOGO_CENTER_WIDTH = 130;
export const BRAND_LOGO_CENTER_HEIGHT = 50;
export const brandLogoCenterClassName =
  "h-9 w-[110px] max-w-[110px] sm:h-10 sm:w-[120px] sm:max-w-[120px] lg:h-[50px] lg:w-[130px] lg:max-w-[130px] object-contain object-left bg-transparent";

/** Brand marks only — keep Header/Footer off the full siteImages barrel */
export const brandLogos = {
  logoLul,
  logoLulLight: logoLul,
  logoLulDark: logoLul,
} as const;
