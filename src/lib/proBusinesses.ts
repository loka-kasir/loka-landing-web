export interface ProBusiness {
  name: string;
  image?: string;
  businessType?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.lokakasir.id';

/** Logo di Cloudinary bisa ratusan KB; minta versi kecil karena tampil paling besar 52px. */
const smallLogo = (href: string) => href.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/, '$1c_limit,w_192,f_auto,q_auto/');

/** Public identities only; the page remains available when the API is down. */
export async function fetchProBusinesses(): Promise<ProBusiness[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/public/pro-businesses?include=business-type`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const body = await res.json();
    if (body?.status !== true || !Array.isArray(body.data)) return [];

    return body.data.flatMap((item: unknown) => {
      if (!item || typeof item !== 'object' || !('name' in item) || typeof item.name !== 'string' || !item.name.trim()) return [];
      let image: string | undefined;
      if ('image' in item && typeof item.image === 'string' && item.image.trim()) {
        try {
          const url = new URL(item.image.trim());
          if (url.protocol === 'https:' || url.protocol === 'http:') image = smallLogo(url.href);
        } catch { /* Invalid logos use the shop name alone. */ }
      }
      const businessType = 'business_type' in item && typeof item.business_type === 'string' ? item.business_type.trim() || undefined : undefined;
      return [{ name: item.name.trim(), image, businessType }];
    });
  } catch {
    return [];
  }
}
