import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://thinkfrst.com'
  const now = new Date()

  return [
    { url: `${base}/`,                changeFrequency: 'weekly',  priority: 1.0,  lastModified: now },
    { url: `${base}/services`,        changeFrequency: 'monthly', priority: 0.9,  lastModified: now },
    { url: `${base}/lab`,             changeFrequency: 'monthly', priority: 0.85, lastModified: now },
    { url: `${base}/case-studies`,    changeFrequency: 'monthly', priority: 0.85, lastModified: now },
    { url: `${base}/case-studies/riphah-international-university`,      changeFrequency: 'monthly', priority: 0.8, lastModified: now },
    { url: `${base}/case-studies/iom-pakistan`,                          changeFrequency: 'monthly', priority: 0.8, lastModified: now },
    { url: `${base}/case-studies/mobilink-microfinance-bank`,            changeFrequency: 'monthly', priority: 0.8, lastModified: now },
    { url: `${base}/case-studies/mobilink-design-thinking-workshop`,     changeFrequency: 'monthly', priority: 0.7, lastModified: now },
    { url: `${base}/about`,           changeFrequency: 'monthly', priority: 0.75, lastModified: now },
    { url: `${base}/contact`,         changeFrequency: 'monthly', priority: 0.7,  lastModified: now },
  ]
}
