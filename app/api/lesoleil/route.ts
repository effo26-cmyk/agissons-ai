
import { NextResponse } from "next/server";

const RSS_URL = "https://lesoleil.sn/feed/";

function extraire(texte: string, balise: string) {
  const regex = new RegExp(
    `<${balise}\\b[^>]*>([\\s\\S]*?)<\\/${balise}>`,
    "i"
  );

  const resultat = texte.match(regex)?.[1] || "";

  return resultat
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET() {
  try {
    const reponse = await fetch(RSS_URL, {
      cache: "no-store",
      headers: {
        "User-Agent": "AGISSONS-AI/1.0",
      },
    });

    if (!reponse.ok) {
      return NextResponse.json(
        { error: "Impossible de contacter Le Soleil." },
        { status: 502 }
      );
    }

    const xml = await reponse.text();

    const elements = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];

    const articles = elements.map((element, index) => {
      const contenu = element[1];

      const dateTexte = extraire(contenu, "pubDate");
      const date = dateTexte
        ? new Date(dateTexte)
        : new Date();

      return {
        id: `lesoleil-${index}`,
        titre: extraire(contenu, "title"),
        categorie: extraire(contenu, "category") || "Actualités",
        date: isNaN(date.getTime())
          ? new Date().toISOString().slice(0, 10)
          : date.toISOString().slice(0, 10),
        source: "Le Soleil",
        lien: extraire(contenu, "link"),
        resume: extraire(contenu, "description"),
      };
    }).filter((article) => article.titre && article.lien);

    return NextResponse.json({
      source: "Le Soleil",
      total: articles.length,
      articles,
    });
  } catch (erreur) {
    console.error("Erreur Le Soleil :", erreur);

    return NextResponse.json(
      { error: "Erreur lors de la récupération des articles." },
      { status: 502 }
    );
  }
}
