import type { OmdbMovie } from "./types"

const BASE_URL = "https://www.omdbapi.com"
const API_KEY = process.env.OMDB_API_KEY

function getKey() {
  if (!API_KEY) throw new Error("API_KEY is not set")
  return API_KEY
}

export async function getMovieById(id: string): Promise<OmdbMovie> {
  const params = new URLSearchParams({
    i: id,
    apikey: getKey(),
    plot: "short",
  })
  const res = await fetch(`${BASE_URL}?${params}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`OMDB: faild fetch Movies, ${res.status}`)
  return res.json()
}
