export default function sitemap() {
  return [
    {
      url: 'https://doddabetta.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://doddabetta.com/about-doddabetta-peak',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
    url: 'https://doddabetta.com/destinations',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
        {
      url: 'https://doddabetta.com/gallery',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
    url: 'https://doddabetta.com/ooty-tourism-getting-there',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
       url: 'https://doddabetta.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
]
}

