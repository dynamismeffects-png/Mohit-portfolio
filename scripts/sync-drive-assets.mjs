import fs from 'node:fs/promises'
import path from 'node:path'

const manifestPath = process.argv[2]
const workspaceRoot = process.argv[3] || process.cwd()

if (!manifestPath) {
  throw new Error('Usage: node scripts/sync-drive-assets.mjs <manifest.json> [workspace-root]')
}

const assets = JSON.parse(await fs.readFile(manifestPath, 'utf8'))
const downloadHosts = [
  (id) => `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
  (id) => `https://drive.google.com/uc?export=download&id=${id}&confirm=t`,
]

let cursor = 0
let downloaded = 0
let skipped = 0
const failures = []

async function fetchAsset(asset) {
  let lastError

  for (const makeUrl of downloadHosts) {
    try {
      const response = await fetch(makeUrl(asset.id), {
        redirect: 'follow',
        headers: { 'user-agent': 'Mozilla/5.0 MohitPortfolioArchive/1.0' },
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const contentType = response.headers.get('content-type') || ''
      const bytes = Buffer.from(await response.arrayBuffer())
      if (contentType.includes('text/html') || bytes.length < 512) {
        throw new Error(`Unexpected ${contentType || 'response'} (${bytes.length} bytes)`)
      }

      return bytes
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}

async function worker() {
  while (cursor < assets.length) {
    const asset = assets[cursor]
    cursor += 1
    const destination = path.join(workspaceRoot, ...asset.relativePath.split('/'))

    try {
      const existing = await fs.stat(destination).catch(() => null)
      if (existing?.size > 512) {
        skipped += 1
        continue
      }

      const bytes = await fetchAsset(asset)
      await fs.mkdir(path.dirname(destination), { recursive: true })
      await fs.writeFile(destination, bytes)
      downloaded += 1

      if (downloaded % 20 === 0) {
        console.log(`Downloaded ${downloaded} new files...`)
      }
    } catch (error) {
      failures.push({ asset, message: error instanceof Error ? error.message : String(error) })
    }
  }
}

await Promise.all(Array.from({ length: 8 }, () => worker()))

console.log(JSON.stringify({ total: assets.length, downloaded, skipped, failed: failures.length }, null, 2))

if (failures.length) {
  console.error(JSON.stringify(failures, null, 2))
  process.exitCode = 1
}
