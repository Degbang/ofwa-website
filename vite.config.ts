import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SITE = 'https://ofwafrica.org'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Link previews (WhatsApp, Facebook, search results) don't run JavaScript, so
 * every blog address needs its own HTML file with that post's title, summary
 * and picture. Each is a copy of index.html that loads the same app.
 */
const blogSharePages = (): Plugin => {
  let outDir = 'dist'

  return {
    name: 'ofwa-blog-share-pages',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const posts: { slug: string; title: string; description: string; cover: { src: string } }[] =
        JSON.parse(readFileSync('src/data/blog/posts.json', 'utf8'))

      const write = (path: string, title: string, description: string, type: string, image?: string) => {
        const swap = (html: string, pattern: RegExp, value: string) => {
          if (!pattern.test(html)) throw new Error(`index.html no longer contains ${pattern}`)
          return html.replace(pattern, () => value)
        }
        const t = escapeHtml(title)
        const d = escapeHtml(description)

        let html = swap(template, /<title>.*?<\/title>/, `<title>${t} | Open Foundation West Africa</title>`)
        html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`)
        html = swap(html, /<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`)
        html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`)
        html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`)
        html = swap(
          html,
          /<\/head>/,
          [
            `  <link rel="canonical" href="${SITE}/${path}" />`,
            `    <meta property="og:url" content="${SITE}/${path}" />`,
            ...(image
              ? [
                  `    <meta property="og:image" content="${SITE}${image}" />`,
                  '    <meta name="twitter:card" content="summary_large_image" />',
                ]
              : []),
            '  </head>',
          ].join('\n'),
        )
        writeFileSync(join(outDir, `${path}.html`), html)
      }

      mkdirSync(join(outDir, 'blog'), { recursive: true })
      write('blog', 'Blog', 'Workshops, campaigns, contests and community news from the OFWA team.', 'website')
      for (const post of posts) {
        write(`blog/${post.slug}`, post.title, post.description, 'article', post.cover.src)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogSharePages()],
  server: {
    host: true,
    port: 5173
  }
})
