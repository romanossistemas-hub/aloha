import { googleMapsUrl, staticReviews } from '@/content/reviews';

/**
 * Roda no build (export estatico). Se a API do Google falhar, o site sai
 * com a lista local em vez de quebrar o deploy.
 */
export async function getReviews(locale) {
  const fallback = {
    source: 'static',
    url: googleMapsUrl,
    rating: null,
    total: null,
    items: staticReviews.map((review) => ({
      author: review.author,
      rating: review.rating,
      when: review.when,
      text: review.text[locale] || review.text.pt,
    })),
  };

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return fallback;

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${
        locale === 'en' ? 'en' : 'pt-BR'
      }`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
      }
    );
    if (!response.ok) throw new Error(`places responded ${response.status}`);

    const place = await response.json();
    const items = (place.reviews || [])
      .filter((review) => review.rating >= 4)
      .map((review) => ({
        author: review.authorAttribution?.displayName || 'Google',
        rating: review.rating,
        when: review.relativePublishTimeDescription || '',
        text: review.originalText?.text || review.text?.text || '',
      }))
      .filter((review) => review.text);

    if (!items.length) return fallback;

    return {
      source: 'google',
      url: place.googleMapsUri || googleMapsUrl,
      rating: place.rating ?? null,
      total: place.userRatingCount ?? null,
      items,
    };
  } catch (error) {
    console.warn('[reviews] usando depoimentos locais:', error.message);
    return fallback;
  }
}
