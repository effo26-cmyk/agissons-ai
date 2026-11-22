
import { NextResponse } from "next/server";

const SENEWEB_URL = "https://seneweb.com/feed";

function nettoyer(texte: string) {
  return texte
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extraire(bloc: string, balise: string) {
  const resultat = bloc.match(
    new RegExp(`<${balise}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${balise}>`, "i")
  );

  return resultat ? nettoyer(resultat[1]) : "";
}

export async function GET() {
  try {
    const reponse = await fetch(SENEWEB_URL, {
      cache: "no-store",
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
        "User-Agent": "AGISSONS-AI/1.0",
      },
    });

    if (!reponse.ok) {
      return NextResponse.json(
        { error: `Seneweb a répondu avec le statut ${reponse.status}` },
        { status: 502 }
      );
    }

    const xml = await reponse.text();

    const elements =
      xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) ||
      xml.match(/<entry(?:\s[^>]*)?>[\s\S]*?<\/entry>/gi) ||
      [];

    const articles = elements.slice(0, 30).map((element, index) => {
      const lienRSS = element.match(
        /<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i
      );

      return {
        id: `seneweb-${index}`,
        titre: extraire(element, "title"),
        date:
          extraire(element, "pubDate") ||
          extraire(element, "published") ||
          extraire(element, "updated"),
        source: "Seneweb",
        lien: extraire(element, "link") || lienRSS?.[1] || "",
        resume:
          extraire(element, "description") ||
          extraire(element, "summary") ||
          extraire(element, "content"),
        categorie: "Actualités",
      };
    }).filter((article) => article.titre && article.lien);

    return NextResponse.json({
      source: "Seneweb",
      total: articles.length,
      articles,
      diagnostic: articles.length === 0
        ? "Aucun article RSS exploitable. Le format du flux doit être vérifié."
        : undefined,
    });
  } catch (erreur) {
    console.error("Erreur Seneweb :", erreur);

    return NextResponse.json(
      { error: "Impossible de récupérer le flux Seneweb." },
      { status: 502 }
    );
  }
}
