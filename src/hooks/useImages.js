import { useQuery } from '@tanstack/react-query'
import { fetchAllImages, buildImageMaps } from '../api/images'

export function useImages() {
  const { data, ...rest } = useQuery({
    queryKey: ['images'],
    queryFn: fetchAllImages,
    staleTime: Infinity,
  })

  const maps = data ? buildImageMaps(data) : { imageMap: new Map(), nameMap: new Map() }

  return { ...maps, ...rest }
}
