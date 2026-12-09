import { hotelConfig } from '@/config/hotel.config';

/**
 * Generates JSON-LD structured data for Hotel + LocalBusiness schema
 * directly from hotel.config.ts so rebranded client sites rank cleanly.
 */
export function buildHotelJsonLd(): Record<string, unknown> {
  const { identity, contact, seo, amenities, rooms } = hotelConfig;

  return {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LocalBusiness'],
    name: identity.name,
    description: seo.description,
    url: seo.siteUrl,
    image: `${seo.siteUrl}${seo.ogImage}`,
    telephone: contact.phoneDisplay,
    email: contact.email,
    priceRange: identity.priceRangeLkr,
    starRating: {
      '@type': 'Rating',
      ratingValue: String(identity.stars),
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.addressLines[0],
      addressLocality: identity.city,
      addressRegion: 'Central Province',
      postalCode: '20000',
      addressCountry: 'LK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: contact.coordinates.lat,
      longitude: contact.coordinates.lng,
    },
    checkinTime: '14:00',
    checkoutTime: '11:00',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: seo.ratingValue,
      reviewCount: seo.reviewCount,
      bestRating: 5,
    },
    amenityFeature: amenities.slice(0, 12).map((item) => ({
      '@type': 'LocationFeatureSpecification',
      name: item.name,
      value: true,
    })),
    makesOffer: rooms.map((room) => ({
      '@type': 'Offer',
      name: room.name,
      priceCurrency: 'LKR',
      price: room.priceLkr,
      availability: 'https://schema.org/InStock',
    })),
  };
}

export function injectHotelJsonLd(): void {
  const scriptId = 'hotel-structured-data';
  if (document.getElementById(scriptId)) return;

  const script = document.createElement('script');
  script.id = scriptId;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(buildHotelJsonLd());
  document.head.appendChild(script);
}
