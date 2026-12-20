export const companyLink = (url?: string): string | undefined => {
  if (!url) return url;

  try {
    const parsed = new URL(url);
    parsed.searchParams.set('utm_source', 'losangelescateringexperts');
    parsed.searchParams.set('utm_medium', 'referral');
    parsed.searchParams.set('utm_campaign', 'directory_listing');
    return parsed.toString();
  } catch {
    return url;
  }
};
