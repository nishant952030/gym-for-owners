import React from 'react';

export default function StructuredData() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FlexFlow Gym Tracker — Hefty Gym Edition',
    operatingSystem: 'All (Web, iOS, Android PWA)',
    applicationCategory: 'BusinessApplication',
    ratingValue: '4.9',
    ratingCount: '150',
    price: '0.00',
    priceCurrency: 'INR',
    description: 'Lightweight gym and client management software to track member fees, replace paper registers, and send 1-click WhatsApp payment reminders for Hefty Gym and small gym owners in India and worldwide.',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '150',
    },
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Hefty Gym Management Software',
    image: 'https://flexflowgym.com/og-image.png',
    '@id': 'https://flexflowgym.com',
    url: 'https://flexflowgym.com',
    telephone: '+919634060320',
    priceRange: '₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hefty Gym Fitness Center',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110001',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
}
