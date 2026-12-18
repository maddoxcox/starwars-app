import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchCharacterPage } from '../api/swapi'

export function useCharacters() {
  return useInfiniteQuery({
    queryKey: ['characters'],
    queryFn: ({ pageParam }) => fetchCharacterPage(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.next ? lastPageParam + 1 : undefined,
  })
}
