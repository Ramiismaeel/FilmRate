import { NextResponse } from "next/server"
import { getMovieById } from "@/app/lib/omdb"

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  if (!/^tt\d+$/.test(id)) {
    return NextResponse.json({ error: "Invalid IMDb ID" }, { status: 400 })
  }

  try {
    const movie = await getMovieById(id)
    if (movie.Response === "False") {
      return NextResponse.json(
        { error: movie.Error ?? "Not found" },
        { status: 404 }
      )
    }
    return NextResponse.json(movie)
  } catch {
    return NextResponse.json({ error: "OMDB fetch failed" }, { status: 500 })
  }
}
