import type { PhotoStrip } from '@/types/photo-booth'

type StoredPhoto = Omit<PhotoStrip, 'imageUrl'> & { readonly image: Blob }
const imageUrls = new Map<string, string>()

function openPhotoDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('character-photo-booth', 1)
    let blocked = false
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore('photos', { keyPath: 'id' })
      store.createIndex('roomId', 'roomId')
    }
    request.onsuccess = () => {
      if (blocked) { request.result.close(); return }
      request.result.onversionchange = () => request.result.close()
      resolve(request.result)
    }
    request.onerror = () => reject(request.error)
    request.onblocked = () => { blocked = true; reject(new Error('database-blocked')) }
  })
}

async function photoRequest<T>(mode: IDBTransactionMode, execute: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openPhotoDatabase()
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction('photos', mode)
      const request = execute(transaction.objectStore('photos'))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error ?? new Error('transaction-aborted'))
      transaction.onerror = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

function toPhotoStrip(photo: StoredPhoto): PhotoStrip {
  if (!(photo.image instanceof Blob) || typeof photo.id !== 'string' || typeof photo.roomId !== 'string'
    || typeof photo.characterId !== 'string' || !Number.isFinite(photo.createdAt)) throw new Error('invalid-photo')
  let imageUrl = imageUrls.get(photo.id)
  if (!imageUrl) {
    imageUrl = URL.createObjectURL(photo.image)
    imageUrls.set(photo.id, imageUrl)
  }
  return { id: photo.id, roomId: photo.roomId, characterId: photo.characterId, createdAt: photo.createdAt, imageUrl }
}

export async function savePhotoStrip(input: { readonly id: string; readonly roomId: string; readonly characterId: string; readonly image: Blob }): Promise<void> {
  await photoRequest('readwrite', store => store.put({ ...input, createdAt: Date.now() } satisfies StoredPhoto))
}

export async function getPhotoStrip(id: string): Promise<PhotoStrip | undefined> {
  const photo: StoredPhoto | undefined = await photoRequest('readonly', store => store.get(id))
  return photo ? toPhotoStrip(photo) : undefined
}

export async function getPhotoStrips(roomId?: string): Promise<readonly PhotoStrip[]> {
  const photos: StoredPhoto[] = await photoRequest('readonly', store => roomId ? store.index('roomId').getAll(roomId) : store.getAll())
  return photos.map(toPhotoStrip).sort((a, b) => b.createdAt - a.createdAt)
}

export async function deletePhotoStrip(id: string) {
  await photoRequest('readwrite', store => store.delete(id))
  const url = imageUrls.get(id)
  if (url) URL.revokeObjectURL(url)
  imageUrls.delete(id)
}
