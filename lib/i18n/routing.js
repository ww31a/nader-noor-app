import { defaultLocale, isLocale } from "@/lib/i18n/settings";

const externalPattern = /^(https?:)?\/\//;

export function localizedPath(path, locale = defaultLocale) {
  const safeLocale = isLocale(locale) ? locale : defaultLocale;

  if (!path || path === "#") {
    return path || `/${safeLocale}`;
  }

  if (externalPattern.test(path) || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (normalizedPath === `/${safeLocale}` || normalizedPath.startsWith(`/${safeLocale}/`)) {
    return normalizedPath;
  }

  return `/${safeLocale}${normalizedPath}`;
}

export function stripLocale(pathname) {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  if (!isLocale(maybeLocale)) {
    return pathname;
  }

  const stripped = `/${segments.slice(2).join("/")}`;
  return stripped === "/" ? "/" : stripped.replace(/\/$/, "");
}
