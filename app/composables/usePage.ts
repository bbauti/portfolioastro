import { mdPath, site } from '#shared/site'

// image: a 1200×630 card in public; pages without one share the home card.
export function usePage({ path, title, description, image }: { path: string; title: string; description: string; image?: { src: string; alt: string } }) {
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
    ogImage: `${site.url}/${image?.src ?? 'og.png'}`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: image?.alt ?? `${site.name}, ${site.role}`,
    twitterCard: 'summary_large_image',
  })
  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', type: 'text/markdown', href: mdPath(path), title: 'Markdown' },
    ],
  })
}
