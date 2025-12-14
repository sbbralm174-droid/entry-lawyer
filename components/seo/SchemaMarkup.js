// This component should be server-side only
export default function SchemaMarkup() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Johnathan Carter Law',
    description: 'Expert legal representation in criminal law, family law, civil litigation, and more.',
    url: 'https://carterlaw.com',
    telephone: '+1234567890',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Legal Avenue, Suite 100',
      addressLocality: 'City',
      addressRegion: 'State',
      postalCode: '12345',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '40.7128',
      longitude: '-74.0060',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '14:00',
      },
    ],
    priceRange: '$$',
    image: 'https://carterlaw.com/og-image.jpg',
    sameAs: [
      'https://facebook.com/carterlaw',
      'https://linkedin.com/in/carterlaw',
      'https://twitter.com/carterlaw',
    ],
    areaServed: ['City', 'State', 'Metro Area'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Legal Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Criminal Law Defense',
            description: 'Expert representation for criminal charges',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Family Law Services',
            description: 'Divorce, child custody, and family matters',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Civil Litigation',
            description: 'Property disputes and civil cases',
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}