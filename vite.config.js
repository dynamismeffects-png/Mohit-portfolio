import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const virtualBrandGalleries = 'virtual:brand-galleries'
const resolvedBrandGalleries = `\0${virtualBrandGalleries}`

function collectImages(directory, root = directory) {
  if (!fs.existsSync(directory)) return []

  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolutePath = path.join(directory, entry.name)
    if (entry.isDirectory()) return collectImages(absolutePath, root)
    if (!/\.(png|jpe?g|webp|gif)$/i.test(entry.name)) return []

    const relativePath = path.relative(path.resolve('public'), absolutePath)
    const encodedPath = relativePath
      .split(path.sep)
      .map((segment) => encodeURI(segment).replace(/#/g, '%23').replace(/\?/g, '%3F'))
      .join('/')

    return `/${encodedPath}`
  })
}

function brandGalleryManifest() {
  return {
    name: 'brand-gallery-manifest',
    resolveId(id) {
      return id === virtualBrandGalleries ? resolvedBrandGalleries : null
    },
    load(id) {
      if (id !== resolvedBrandGalleries) return null

      const brandsDirectory = path.resolve('public/media/brands')
      const galleries = fs.existsSync(brandsDirectory)
        ? Object.fromEntries(
            fs.readdirSync(brandsDirectory, { withFileTypes: true })
              .filter((entry) => entry.isDirectory())
              .map((entry) => [entry.name, collectImages(path.join(brandsDirectory, entry.name))]),
          )
        : {}

      return `export default ${JSON.stringify(galleries)}`
    },
  }
}

export default defineConfig({
  plugins: [brandGalleryManifest(), react()],
})
