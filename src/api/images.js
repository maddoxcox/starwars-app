export async function fetchAllImages() {
  const res = await fetch('https://akabab.github.io/starwars-api/api/all.json')
  if (!res.ok) throw new Error('Failed to fetch images')
  return res.json()
}

const PLACEHOLDER =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"%3E%3Crect width="200" height="200" fill="%23111"%2F%3E%3Ctext x="100" y="110" text-anchor="middle" font-size="60" fill="%23FFE81F"%3E%3F%3C%2Ftext%3E%3C%2Fsvg%3E'

export function buildImageMaps(imageList) {
  const imageMap = new Map()
  const nameMap = new Map()
  for (const item of imageList) {
    imageMap.set(item.id, item.image)
    nameMap.set(item.name.toLowerCase(), item.image)
  }
  return { imageMap, nameMap }
}

export function getPortrait(swapiUrl, name, imageMap, nameMap) {
  const match = swapiUrl.match(/\/(\d+)\/$/)
  if (match) {
    const id = parseInt(match[1], 10)
    if (imageMap.has(id)) return imageMap.get(id)
  }
  const byName = nameMap.get(name.toLowerCase())
  if (byName) return byName
  return PLACEHOLDER
}
