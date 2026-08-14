import fs from 'node:fs/promises'
import path from 'node:path'

const baseUrl = (process.argv[2] || 'http://127.0.0.1:4174').replace(/\/$/, '')
const galleryRoot = path.resolve('public/media/brands')
const supportedImage = /\.(png|jpe?g|webp|gif)$/i

async function collectFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map(async (entry) => {
    const absolutePath = path.join(directory, entry.name)
    if (entry.isDirectory()) return collectFiles(absolutePath)
    return supportedImage.test(entry.name) ? [absolutePath] : []
  }))

  return files.flat()
}

function publicUrl(filePath) {
  const relativePath = path.relative(path.resolve('public'), filePath)
  const encodedPath = relativePath
    .split(path.sep)
    .map((segment) => encodeURI(segment).replace(/#/g, '%23').replace(/\?/g, '%3F'))
    .join('/')

  return `${baseUrl}/${encodedPath}`
}

const files = await collectFiles(galleryRoot)
let cursor = 0
const failures = []

async function worker() {
  while (cursor < files.length) {
    const filePath = files[cursor]
    cursor += 1

    try {
      const response = await fetch(publicUrl(filePath))
      const contentType = response.headers.get('content-type') || ''
      if (!response.ok || !contentType.startsWith('image/')) {
        failures.push({ filePath, status: response.status, contentType })
      }
    } catch (error) {
      failures.push({ filePath, error: error instanceof Error ? error.message : String(error) })
    }
  }
}

await Promise.all(Array.from({ length: 12 }, () => worker()))

console.log(JSON.stringify({ checked: files.length, failed: failures.length }, null, 2))

if (failures.length) {
  console.error(JSON.stringify(failures, null, 2))
  process.exitCode = 1
}
