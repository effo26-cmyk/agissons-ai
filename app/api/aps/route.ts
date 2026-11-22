
import { NextResponse } from "next/server";

const APS_URL = "https://aps.sn/sitemap.rss";

export async function GET() {
  try {
    const response = await fetch(APS_URL, {
      cache: "no-store",
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Erreur APS : ${response.status}` },
        { status: 502 }
      );
    }

    const xml = await response.text();

    const items =
      xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) || [];

    const articles = items.slice(0, 30).map((item, index) => {
      const getText = (tag: string) => {
        const match = item.match(
          new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
        );

        return match
          ? match[1]
              .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
              .replace(/<[^>]*>/g, " ")
              .replace(/&amp;/g, "&")
              .trim()
          : "";
      };

      return {
        id: `aps-${index}`,
        titre: getText("title"),
        date: getText("pubDate"),
        source: "Agence de Presse Sénégalaise",
        lien: getText("link"),
        resume: getText("description").slice(0, 500),
        categorie: "Politique",
      };
    });

    return NextResponse.json({
      source: "APS",
      total: articles.length,
      articles,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Impossible de contacter APS." },
      { status: 502 }
    );
  }
}
