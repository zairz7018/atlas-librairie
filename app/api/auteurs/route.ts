import { NextResponse } from "next/server";
import { getAllAuthors } from "@/lib/authors";

// Cette route API retourne simplement la liste des auteurs au format JSON.
// Elle montre qu'avec l'App Router, les routes API se placent elles aussi dans app/.
export async function GET() {
  return NextResponse.json({
    count: getAllAuthors().length,
    authors: getAllAuthors(),
  });
}
