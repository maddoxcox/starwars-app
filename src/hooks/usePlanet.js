import { useQuery } from '@tanstack/react-query'
import { fetchPlanet } from '../api/swapi'

export function usePlanet(url) {
  return useQuery({
    queryKey: ['planet', url],
    queryFn: () => fetchPlanet(url),
    staleTime: Infinity,
    enabled: Boolean(url),
  })
}
