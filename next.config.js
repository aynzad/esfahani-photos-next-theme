/** @type {import('next').NextConfig} */
/* eslint-disable @typescript-eslint/no-var-requires */
const prismic = require('@prismicio/client')
const fetch = require('node-fetch')

const nextConfig = async () => {
  // @plaiceholder/next v3 is published as ESM only
  const { default: withPlaiceholder } = await import('@plaiceholder/next')
  let locales = ['en-us']

  try {
    const client = prismic.createClient(process.env.NEXT_PUBLIC_API_ENDPOINT, {
      fetch
    })
    const repository = await client.getRepository()
    locales = repository.languages.map(lang => lang.id)
  } catch (e) {
    console.log(e)
  }

  return withPlaiceholder({
    reactStrictMode: true,
    images: {
      qualities: [75, 100],
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'images.prismic.io'
        }
      ]
    },
    rewrites: async () => [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap'
      },
      {
        source: '/rss.xml',
        destination: '/api/rss/:locale',
        has: [{ type: 'query', key: 'locale' }]
      },
      {
        source: '/rss.xml',
        destination: `/api/rss/${process.env.DEFAULT_LOCALE || locales[0]}`
      }
    ],
    redirects: async () => {
      return [
        {
          source: '/admin',
          destination: `https://${prismic.getRepositoryName(
            process.env.NEXT_PUBLIC_API_ENDPOINT
          )}.prismic.io`,
          permanent: true
        }
      ]
    },
    i18n: {
      locales,
      defaultLocale: process.env.DEFAULT_LOCALE || locales[0]
    }
  })
}

module.exports = nextConfig
