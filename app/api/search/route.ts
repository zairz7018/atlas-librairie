import { NextRequest, NextResponse } from "next/server";
import { searchBooks } from "@/lib/books";

// Un Route Handler dans app/api fonctionne comme un endpoint API.
// Ici, on lit le parametre ?query=... puis on retourne un JSON.
// Cette route est utilisee par le composant client de la page /recherche.
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") ?? "";
  const results = searchBooks(query);

  return NextResponse.json({
    query,
    count: results.length,
    results,
  });
}
