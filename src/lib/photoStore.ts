import { openDB, type IDBPDatabase } from 'idb'

const DB_NAME = 'countdown-photos'
const STORE = 'photos'

let dbPromise: Promise<IDBPDatabase> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE)
        }
      },
    })
  }
  return dbPromise
}

/** Downscale + recompress an uploaded photo so large phone photos don't bloat local storage. */
async function compressImage(file: Blob, maxDimension = 1600, quality = 0.82): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return file
  ctx.drawImage(bitmap, 0, 0, width, height)

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob ?? file),
      'image/webp',
      quality,
    )
  })
}

export async function savePhoto(file: Blob): Promise<string> {
  const compressed = await compressImage(file)
  const key = `photo_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  const db = await getDB()
  await db.put(STORE, compressed, key)
  return key
}

export async function getPhotoBlob(key: string): Promise<Blob | undefined> {
  const db = await getDB()
  return db.get(STORE, key)
}

export async function deletePhoto(key: string): Promise<void> {
  const db = await getDB()
  await db.delete(STORE, key)
}

const urlCache = new Map<string, string>()

/** Object URLs are cached per key so repeated renders of the same card don't leak URLs. */
export async function getPhotoUrl(key: string): Promise<string | undefined> {
  const cached = urlCache.get(key)
  if (cached) return cached
  const blob = await getPhotoBlob(key)
  if (!blob) return undefined
  const url = URL.createObjectURL(blob)
  urlCache.set(key, url)
  return url
}
