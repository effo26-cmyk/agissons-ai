"use client";

import { useEffect, useState } from "react";

type Publication = {
  id: number;
  titre: string;
  categorie: string;
  contenu: string;
  statut: string;
};

const categories = [
  "Analyse politique",
  "Économie & finances",
  "Géopolitique",
  "Institutions",
  "Chronologie",
  "Communiqué",
];

export default function PublicationsPage() {
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("Analyse politique");
  const [contenu, setContenu] = useState("");
  const [publications, setPublications] = useState<Publication[]>([]);
  const [recherche, setRecherche] = useState("");
  const [charge, setCharge] = useState(false);

  useEffect(() => {
    try {
      const donnees = localStorage.getItem("agissons-publications");
      if (donnees) {
        setPublications(JSON.parse(donnees));
      }
    } catch {
      console.error("Impossible de charger les publications.");
    }
    setCharge(true);
  }, []);

  useEffect(() => {
    if (charge) {
      localStorage.setItem(
        "agissons-publications",
        JSON.stringify(publications)
      );
    }
  }, [publications, charge]);

  function ajouterPublication() {
    if (!titre.trim() || !contenu.trim()) return;

    const nouvellePublication: Publication = {
      id: Date.now(),
      titre: titre.trim(),
      categorie,
      contenu: contenu.trim(),
      statut: "Brouillon",
    };

    setPublications((anciennes) => [
      ...anciennes,
      nouvellePublication,
    ]);

    setTitre("");
    setContenu("");
  }
function supprimerPublication(id: number) {
  setPublications((anciennes) =>
    anciennes.filter((publication) => publication.id !== id)
  );
}
  const resultats = publications.filter((publication) =>
    publication.titre.toLowerCase().includes(recherche.toLowerCase()) ||
    publication.contenu.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-emerald-400 hover:underline">
          ← Retour au tableau de bord
        </a>

        <header className="mb-8 mt-6">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            AGISSONS AI
          </p>
          <h1 className="mt-2 text-3xl font-black">
            Atelier de publications
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Préparer, organiser et conserver les articles, analyses,
            communiqués et contenus destinés à la publication.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Espace éditorial AGISSONS
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Transformer les recherches documentées en publications claires,
            structurées et vérifiables.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 text-lg font-bold">Rédiger une publication</h2>

          <label className="mb-2 block text-sm text-slate-300">Titre</label>
          <input
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Titre de votre article ou analyse..."
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <label className="mb-2 block text-sm text-slate-300">Catégorie</label>
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label className="mb-2 block text-sm text-slate-300">Contenu</label>
          <textarea
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            rows={10}
            placeholder="Rédigez votre texte ici..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm leading-6 outline-none focus:border-emerald-500"
          />

          <button
            onClick={ajouterPublication}
            className="mt-4 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-400"
          >
            + Enregistrer le brouillon
          </button>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">
            Mes publications ({publications.length})
          </h2>

          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher une publication..."
            className="mb-5 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm outline-none focus:border-emerald-500"
          />

          {resultats.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              Aucune publication enregistrée.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {resultats.map((publication) => (
                <article
                  key={publication.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <p className="text-xs font-bold text-emerald-400">
                    {publication.categorie} · {publication.statut}
                  </p>
                  <h3 className="mt-3 font-bold">{publication.titre}</h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                    {publication.contenu}
                  </p>
                  <button
                    onClick={() => supprimerPublication(publication.id)}
                    className="mt-4 rounded-lg border border-red-500/40 px-3 py-2 text-xs text-red-300 hover:bg-red-950"
                  >
                    Supprimer ce brouillon
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs leading-5 text-emerald-300">
          Sauvegarde automatique activée dans le navigateur de cet appareil.
          Évitez d'effacer les données du naviteur pour conserver vos brouillons.
        </p>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Atelier éditorial et publications.
        </footer>
      </div>
    </main>
  );
}
