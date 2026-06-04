
import Image from 'next/image'
import { getMovieById } from '@/app/lib/omdb'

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
    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4 max-w-7xl px-6 py-4 mx-auto">
      {filterdFeature.map((movie) => (<div className="w-full border-2 border-white  transition-all duration-300 hover:shadow-2xl
                        hover:shadow-black/50 hover:-translate-y-1" key={movie.imdbID}>
                          <h2 className="p-1 font-bold text-center">{movie.Title}</h2>
         <Image
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            width="500"
            height="500"
            className="object-cover"
          />
      </div>)
        
      )}
     <div></div>
    </div>
  );
}
