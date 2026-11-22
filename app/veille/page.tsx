
"use client";

import { useEffect, useState } from "react";

type Article = {
  id: number;
  titre: string;
  categorie: string;
  date: string;
  source: string;
  lien: string;
  resume: string;
};

type Archive = {
  id: number;
  titre: string;
  categorie: string;
  date: string;
  source: string;
  notes: string;
};

const CATEGORIES = [
  "Politique",
  "Économie",
  "Institutions",
  "Société",
  "International",
  "Géopolitique",
  "Médias",
  "Autres",
];

export default function VeillePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [archives, setArchives] = useState<Archive[]>([]);
  const [charge, setCharge] = useState(false);

  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("Politique");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [source, setSource] = useState("");
  const [lien, setLien] = useState("");
  const [resume, setResume] = useState("");

  const [recherche, setRecherche] = useState("");
  const [filtreCategorie, setFiltreCategorie] = useState("Toutes");
  const [modificationId, setModificationId] = useState<number | null>(null);

  useEffect(() => {
    try {
      const articlesSauves = localStorage.getItem("agissons-veille");
      const archivesSauvees = localStorage.getItem("agissons-archives");

      if (articlesSauves) setArticles(JSON.parse(articlesSauves));
      if (archivesSauvees) setArchives(JSON.parse(archivesSauvees));
    } catch (erreur) {
      console.error("Erreur de chargement :", erreur);
    }

    setCharge(true);
  }, []);

  useEffect(() => {
    if (charge) {
      localStorage.setItem("agissons-veille", JSON.stringify(articles));
      localStorage.setItem("agissons-archives", JSON.stringify(archives));
    }
  }, [articles, archives, charge]);

  function viderFormulaire() {
    setTitre("");
    setCategorie("Politique");
    setDate(new Date().toISOString().slice(0, 10));
    setSource("");
    setLien("");
    setResume("");
    setModificationId(null);
  }

  function ajouterArticle() {
    if (!titre.trim() || !date || !source.trim() || !resume.trim()) {
      alert("Veuillez remplir le titre, la date, la source et le résumé.");
      return;
    }

    const nouvelArticle: Article = {
      id: modificationId ?? Date.now(),
      titre: titre.trim(),
      categorie,
      date,
      source: source.trim(),
      lien: lien.trim(),
      resume: resume.trim(),
    };

    if (modificationId !== null) {
      setArticles((anciens) =>
        anciens.map((article) =>
          article.id === modificationId ? nouvelArticle : article
        )
      );
      alert("Article modifié avec succès.");
    } else {
      setArticles((anciens) => [nouvelArticle, ...anciens]);
      alert("Article ajouté avec succès.");
    }

    viderFormulaire();
  }

  function modifierArticle(article: Article) {
    setModificationId(article.id);
    setTitre(article.titre);
    setCategorie(article.categorie);
    setDate(article.date);
    setSource(article.source);
    setLien(article.lien);
    setResume(article.resume);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function supprimerArticle(id: number) {
    if (confirm("Voulez-vous vraiment supprimer cet article ?")) {
      setArticles((anciens) =>
        anciens.filter((article) => article.id !== id)
      );
    }
  }

  function archiverArticle(article: Article) {
    const archive: Archive = {
      id: Date.now(),
      titre: article.titre,
      categorie: article.categorie,
      date: article.date,
      source: article.source,
      notes: article.resume,
    };

    setArchives((anciennes) => [archive, ...anciennes]);
    setArticles((anciens) =>
      anciens.filter((item) => item.id !== article.id)
    );

    alert("Article transféré dans les archives.");
  }

  async function importerSource(
    url: string,
    nomSource: string,
    decalage: number
  ) {
    try {
      const reponse = await fetch(url, { cache: "no-store" });

      if (!reponse.ok) {
        throw new Error("Erreur du serveur : " + reponse.status);
      }

      const donnees = await reponse.json();

      if (!Array.isArray(donnees.articles)) {
        throw new Error("Aucun article exploitable reçu.");
      }

      const nouveauxArticles: Article[] = donnees.articles
        .filter((item: any) => item.titre)
        .map((item: any, index: number) => ({
          id: Date.now() + index + decalage,
          titre: String(item.titre || ""),
          categorie: String(item.categorie || "Autres"),
          date: String(item.date || new Date().toISOString().slice(0, 10)),
          source: nomSource,
          lien: String(item.lien || ""),
          resume: String(
            item.resume || "Article importé depuis " + nomSource
          ),
        }));

      const liensExistants = new Set(
        articles.map((article) => article.lien).filter(Boolean)
      );

      const articlesNouveaux = nouveauxArticles.filter(
        (article) =>
          !article.lien || !liensExistants.has(article.lien)
      );

      if (articlesNouveaux.length === 0) {
        alert("Aucun nouvel article à importer depuis " + nomSource + ".");
        return;
      }

      setArticles((anciens) => [...articlesNouveaux, ...anciens]);

      alert(
        articlesNouveaux.length +
          " article(s) importé(s) depuis " +
          nomSource +
          "."
      );
    } catch (erreur) {
      console.error("Erreur importation :", erreur);
      alert("Impossible d'importer les articles de " + nomSource + ".");
    }
  }

  function importerAPS() {
    return importerSource("/api/aps", "APS", 0);
  }

  function importerSeneweb() {
    return importerSource("/api/seneweb", "Seneweb", 1000);
  }

  function importerRTS() {
    return importerSource("/api/rts", "RTS", 2000);
  }

  function importerLeSoleil() {
    return importerSource("/api/lesoleil", "Le Soleil", 3000);
  }

  function importerAfriqueConfidentielle() {
    return importerSource(
      "/api/afriqueconfidentielle",
      "Afrique Confidentielle",
      4000
    );
  }

  const articlesFiltres = articles.filter((article) => {
    const texte =
      article.titre +
      " " +
      article.source +
      " " +
      article.resume;

    const correspondRecherche = texte
      .toLowerCase()
      .includes(recherche.toLowerCase());

    const correspondCategorie =
      filtreCategorie === "Toutes" ||
      article.categorie === filtreCategorie;

    return correspondRecherche && correspondCategorie;
  });

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">

        <header>
          <h1 className="text-3xl font-bold text-cyan-400">
            AGISSONS AI
          </h1>
          <h2 className="mt-2 text-2xl font-semibold">
            Veille médiatique
          </h2>
          <p className="mt-2 text-slate-400">
            Collecte, suivi et archivage des actualités.
          </p>
        </header>

        <section className="rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="mb-4 text-xl font-bold">
            Importer les actualités
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={importerAPS}
              className="rounded-lg bg-blue-700 p-3 font-semibold hover:bg-blue-600"
            >
              Importer les actualités APS
            </button>

            <button
              type="button"
              onClick={importerSeneweb}
              className="rounded-lg bg-orange-700 p-3 font-semibold hover:bg-orange-600"
            >
              Importer les actualités Seneweb
            </button>

            <button
              type="button"
              onClick={importerRTS}
              className="rounded-lg bg-green-700 p-3 font-semibold hover:bg-green-600"
            >
              Importer les actualités RTS
            </button>

            <button
              type="button"
              onClick={importerLeSoleil}
              className="rounded-lg bg-yellow-700 p-3 font-semibold hover:bg-yellow-600"
            >
              Importer les actualités Le Soleil
            </button>

            <button
              type="button"
              onClick={importerAfriqueConfidentielle}
              className="rounded-lg bg-purple-700 p-3 font-semibold hover:bg-purple-600 sm:col-span-2"
            >
              Importer les actualités Afrique Confidentielle
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="mb-4 text-xl font-bold">
            {modificationId !== null ? "Modifier un article" : "Ajouter un article"}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Titre de l'article"
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
            />

            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
            />

            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="Source"
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white"
            />

            <input
              value={lien}
              onChange={(e) => setLien(e.target.value)}
              placeholder="Lien de l'article (facultatif)"
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white md:col-span-2"
            />

            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Résumé ou notes de l'article"
              rows={4}
              className="rounded-lg border border-slate-600 bg-slate-800 p-3 text-white md:col-span-2"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={ajouterArticle}
              className="rounded-lg bg-cyan-700 px-5 py-3 font-semibold hover:bg-cyan-600"
            >
              {modificationId !== null
                ? "Enregistrer les modifications"
                : "Ajouter l'article"}
            </button>

            {modificationId !== null && (
              <button
                type="button"
                onClick={viderFormulaire}
                className="rounded-lg bg-slate-700 px-5 py-3 font-semibold hover:bg-slate-600"
              >
                Annuler
              </button>
            )}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">
            Articles de veille ({articles.length})
          </h2>

          <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un article..."
              className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
            />

            <select
              value={filtreCategorie}
              onChange={(e) => setFiltreCategorie(e.target.value)}
              className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
            >
              <option value="Toutes">Toutes les catégories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {articlesFiltres.length === 0 && (
              <p className="rounded-lg bg-slate-900 p-5 text-slate-400">
                Aucun article trouvé.
              </p>
            )}

            {articlesFiltres.map((article) => (
              <article
                key={article.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <span>{article.source}</span>
                  <span>•</span>
                  <span>{article.date}</span>
                  <span>•</span>
                  <span className="rounded-full bg-cyan-900 px-3 py-1 text-cyan-200">
                    {article.categorie}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">
                  {article.titre}
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-slate-300">
                  {article.resume}
                </p>

                {article.lien && (
                  <a
                    href={article.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-cyan-400 underline"
                  >
                    Lire l'article original
                  </a>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => modifierArticle(article)}
                    className="rounded-lg bg-blue-700 px-4 py-2 hover:bg-blue-600"
                  >
                    Modifier
                  </button>

                  <button
                    type="button"
                    onClick={() => archiverArticle(article)}
                    className="rounded-lg bg-amber-700 px-4 py-2 hover:bg-amber-600"
                  >
                    Archiver
                  </button>

                  <button
                    type="button"
                    onClick={() => supprimerArticle(article.id)}
                    className="rounded-lg bg-red-700 px-4 py-2 hover:bg-red-600"
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="mb-3 text-xl font-bold">
            Archives ({archives.length})
          </h2>

          {archives.length === 0 ? (
            <p className="text-slate-400">
              Aucun article archivé pour le moment.
            </p>
          ) : (
            <div className="space-y-3">
              {archives.map((archive) => (
                <div
                  key={archive.id}
                  className="rounded-lg border border-slate-700 bg-slate-800 p-4"
                >
                  <p className="text-sm text-slate-400">
                    {archive.source} • {archive.date} • {archive.categorie}
                  </p>
                  <h3 className="mt-2 font-bold">{archive.titre}</h3>
                  <p className="mt-2 text-slate-300">{archive.notes}</p>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
