
import { NextResponse } from "next/server";

const SITE_URL = "https://www.afriqueconfidentielle.com";

function nettoyer(texte: string) {
  return texte
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extraireMeta(html: string, nom: string) {
  const regex = new RegExp(
    `<meta[^>]+(?:property|name)=["']${nom}["'][^>]+content=["']([^"']*)["']`,
    "i"
  );

  return nettoyer(html.match(regex)?.[1] || "");
}

export async function GET() {
  try {
    const reponse = await fetch(SITE_URL, {
      cache: "no-store",
      headers: {
        "User-Agent": "AGISSONS-AI/1.0",
      },
    });

    if (!reponse.ok) {
      throw new Error("Le site a répondu avec le statut " + reponse.status);
    }

    const html = await reponse.text();

    const liens = [
      ...html.matchAll(
        /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi
      ),
    ];

    const liensArticles = new Map<string, string>();

    for (const match of liens) {
      const lien = new URL(match[1], SITE_URL).toString();
      const titre = nettoyer(match[2]);

      if (
        lien.startsWith(SITE_URL + "/") &&
        titre.length > 25 &&
        !lien.includes("/recherche") &&
        !lien.includes("/politique") &&
        !lien.includes("/economie") &&
        !lien.includes("/diplomatie") &&
        !lien.includes("/securite") &&
        !lien.includes("/societe") &&
        !lien.includes("/technologie") &&
        !lien.includes("/culture") &&
        !lien.includes("/environnement")
      ) {
        liensArticles.set(lien, titre);
      }
    }

    const resultats = await Promise.all(
      [...liensArticles.entries()].slice(0, 15).map(async ([lien, titre], index) => {
        try {
          const page = await fetch(lien, {
            cache: "no-store",
            headers: {
              "User-Agent": "AGISSONS-AI/1.0",
            },
          });

          if (!page.ok) throw new Error("Article inaccessible");

          const contenu = await page.text();

          const titrePage =
            extraireMeta(contenu, "og:title") || titre;

          const resume =
            extraireMeta(contenu, "og:description") ||
            extraireMeta(contenu, "description") ||
            "Résumé non disponible sur la page.";

          const datePublication =
            extraireMeta(contenu, "article:published_time");

          return {
            id: `afriqueconfidentielle-${index}`,
            titre: titrePage,
            categorie: "Actualités",
            date: datePublication
              ? datePublication.slice(0, 10)
              : "",
            source: "Afrique Confidentielle",
            lien,
            resume,
          };
        } catch {
          return {
            id: `afriqueconfidentielle-${index}`,
            titre,
            categorie: "Actualités",
            date: "",
            source: "Afrique Confidentielle",
            lien,
            resume: "Consulter l'article original pour lire son contenu.",
          };
        }
      })
    );

    const articles = resultats.filter((article) => article.titre);

    return NextResponse.json({
      source: "Afrique Confidentielle",
      total: articles.length,
      articles,
    });
  } catch (erreur) {
    console.error("Erreur Afrique Confidentielle :", erreur);

    return NextResponse.json(
      { error: "Impossible de récupérer les articles." },
      { status: 502 }
    );
  }
}
