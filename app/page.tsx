
import { getMovieById } from '@/app/lib/omdb'

import SearchSection from '@/app/components/SearchSection'


const FEATURED_IDS = [
  'tt0111161', // Shawshank Redemption
  'tt0068646', // The Godfather
  'tt0110912', // Pulp Fiction
  'tt1375666', // Inception
  'tt0816692', // Interstellar
  'tt0137523', // Fight Club
  'tt0903747', // Breaking Bad
  'tt0944947', // Game of Thrones
]
export default async function Home() {
  const featured = await Promise.allSettled(
    FEATURED_IDS.map((id) => getMovieById(id))
  )
  const filterdFeature = featured.filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof getMovieById>>> => r.status === 'fulfilled' && r.value.Response === 'True').map((r) => r.value)
  return (
    <div className="w-full  max-w-7xl px-6 py-4 mx-auto">
    <SearchSection featuredMovies={filterdFeature} />
    </div>
  );
}
