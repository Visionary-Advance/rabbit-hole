// Next.js will automatically generate sitemap.xml from this file

export default function sitemap() {
  const baseUrl = 'https://therabbitholeteabar.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
          zh: `${baseUrl}/zh`,
        },
      },
    },
    {
      url: `${baseUrl}/zh`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          en: baseUrl,
          zh: `${baseUrl}/zh`,
        },
      },
    },
    ...['privacy', 'terms', 'refund-policy'].map((page) => ({
      url: `${baseUrl}/${page}`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'yearly',
      priority: 0.3,
    })),
    {
      url: `${baseUrl}/checkout`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
