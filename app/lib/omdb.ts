import type { OmdbMovie, OmdbSearchResponse } from "./types"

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

export async function searchMovies(
  query: string,
  type?: "movie" | "series",
  page = 1
): Promise<OmdbSearchResponse> {
  const params = new URLSearchParams({
    s: query,
    apikey: getKey(),
    page: String(page),
    ...(type && { type }),
  })

  const res = await fetch(`${BASE_URL}?${params}`, {
    next: { revalidate: 300 }, // 5 min cache
  })

  if (!res.ok) throw new Error(`OMDB error: ${res.status}`)
  return res.json()
}
