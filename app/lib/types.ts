export type MediaType = "movie" | "series" | "episode"

export interface OmdbRating {
  Source: string
  Value: string
}

export interface OmdbSearchResult {
  Title: string
  Year: string
  imdbID: string
  Type: MediaType
  Poster: string
}

export interface OmdbMovie {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  Poster: string
  Ratings: OmdbRating[]
  imdbRating: string
  imdbVotes: string
  imdbID: string
  Type: MediaType
  totalSeasons?: string
  Response: "True" | "False"
  Error?: string
}

export interface OmdbSearchResponse {
  Search?: OmdbSearchResult[]
  totalResults?: string
  Response: "True" | "False"
  Error?: string
}
