import { NextResponse } from "next/server";

const RTS_URL = "https://www.rts.sn";

export async function GET() {
  try {
    const reponse = await fetch(RTS_URL, {
      cache: "no-store",
      headers: {
        "User-Agent": "AGISSONS-AI/1.0",
      },
    });

    if (!reponse.ok) {
      return NextResponse.json(
        { error: `Le site RTS répond avec le statut ${reponse.status}` },
        { status: 502 }
      );
    }

    const html = await reponse.text();

    const liens = [
      ...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi),
    ];

    const articles = liens
      .map((match, index) => {
        const lien = match[1];
        const titre = match[2]
          .replace(/<[^>]*>/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/\s+/g, " ")
          .trim();

        return {
          id: `rts-${index}`,
          titre,
          date: new Date().toISOString().slice(0, 10),
          source: "RTS",
          lien: lien.startsWith("http")
            ? lien
            : new URL(lien, RTS_URL).toString(),
          resume: "Article repéré sur le site de la RTS.",
          categorie: "Médias",
        };
      })
      .filter(
        (article) =>
          article.titre.length > 20 &&
          article.lien.includes("rts.sn")
      )
      .slice(0, 20);

    return NextResponse.json({
      source: "RTS",
      total: articles.length,
      articles,
      diagnostic:
        articles.length === 0
          ? "Aucun article exploitable détecté sur la page d'accueil RTS."
          : undefined,
    });
  } catch (erreur) {
    console.error("Erreur RTS :", erreur);

    return NextResponse.json(
      { error: "Impossible de récupérer les actualités RTS." },
      { status: 502 }
    );
  }
}