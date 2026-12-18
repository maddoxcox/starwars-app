export async function fetchCharacterPage(page) {
  const res = await fetch(`https://swapi.dev/api/people/?page=${page}`)
  if (!res.ok) throw new Error('Failed to fetch characters')
  return res.json()
}

export async function fetchPlanet(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch planet')
  return res.json()
}
