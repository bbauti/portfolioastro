import { mdPath, site } from '#shared/site'

export function usePage({ path, title, description }: { path: string; title: string; description: string }) {
  const url = site.url + path
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: site.name,
    ogLocale: 'en_US',
    ogImage: `${site.url}/og.png`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: `${site.name}, ${site.role}`,
    twitterCard: 'summary_large_image',
  })
  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', type: 'text/markdown', href: mdPath(path), title: 'Markdown' },
    ],
  })
}
