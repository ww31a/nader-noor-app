import { cache } from "react";
import { headers } from "next/headers";

export function getBrandFromHost(host) {
  const hostname = host?.split(':')[0] || '';
  if (hostname.startsWith('noor.')) return 'noor';
  return 'nader';
}

/**
 * Cached brand detector for server components.
 * Deduplicates across layout + page within a single request.
 */
export const getBrand = cache(async () => {
  const headersList = await headers();
  return getBrandFromHost(headersList.get("host"));
});
