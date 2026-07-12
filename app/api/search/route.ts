import { NextRequest, NextResponse } from "next/server"
import { searchMovies } from "@/app/lib/omdb"

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const query = searchParams.get("q")?.trim()
  const type = searchParams.get("type") as "movie" | "series" | null
  const page = Number(searchParams.get("page") ?? "1")

  if (!query) {
    return NextResponse.json({ error: "Query required" }, { status: 400 })
  }

  try {
    const data = await searchMovies(query, type ?? undefined, page)
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "OMDB fetch failed" }, { status: 500 })
  }
}
