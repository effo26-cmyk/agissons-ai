
"use client";

import { useEffect, useState } from "react";

type Archive = {
  id: number;
  titre: string;
  categorie: string;
  date: string;
  source: string;
  notes: string;
};

const categories = [
  "Toutes les archives",
  "Politique",
  "Institutions",
  "Économie",
  "Géopolitique",
  "Justice",
  "Médias",
];

export default function ArchivesPage() {
  const [archives, setArchives] = useState<Archive[]>([]);
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("Politique");
  const [date, setDate] = useState("");
  const [source, setSource] = useState("");
  const [notes, setNotes] = useState("");
  const [filtre, setFiltre] = useState("Toutes les archives");
  const [recherche, setRecherche] = useState("");
  const [charge, setCharge] = useState(false);

  useEffect(() => {
    try {
      const donnees = localStorage.getItem("agissons-archives");
      if (donnees) {
        setArchives(JSON.parse(donnees));
      }
    } catch {
      console.error("Impossible de charger les archives.");
    }
    setCharge(true);
  }, []);

  useEffect(() => {
    if (charge) {
      localStorage.setItem("agissons-archives", JSON.stringify(archives));
    }
  }, [archives, charge]);

  function ajouterArchive() {
    if (!titre.trim() || !date || !source.trim()) return;

    const nouvelleArchive: Archive = {
      id: Date.now(),
      titre: titre.trim(),
      categorie,
      date,
      source: source.trim(),
      notes: notes.trim(),
    };

    setArchives((anciennes) => [...anciennes, nouvelleArchive]);
    setTitre("");
    setDate("");
    setSource("");
    setNotes("");
  }

  function supprimerArchive(id: number) {
    setArchives((anciennes) =>
      anciennes.filter((archive) => archive.id !== id)
    );
  }

  const resultats = archives.filter((archive) => {
    const correspondCategorie =
      filtre === "Toutes les archives" || archive.categorie === filtre;

    const correspondRecherche =
      archive.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      archive.source.toLowerCase().includes(recherche.toLowerCase()) ||
      archive.notes.toLowerCase().includes(recherche.toLowerCase());

    return correspondCategorie && correspondRecherche;
  });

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
          <h1 className="mt-2 text-3xl font-black">Archives & veille</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Conserver les informations, organiser les sources et retrouver
            les événements importants de la vie publique.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Centre de documentation AGISSONS
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Constituer une mémoire documentaire, classer les informations
            et faciliter les recherches historiques et politiques.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 text-lg font-bold">Ajouter une archive</h2>

          <label className="mb-2 block text-sm text-slate-300">
            Titre du document ou de l'information
          </label>
          <input
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Exemple : Déclaration officielle du gouvernement"
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <label className="mb-2 block text-sm text-slate-300">Catégorie</label>
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"
          >
            {categories.slice(1).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label className="mb-2 block text-sm text-slate-300">
            Date du document ou de l'événement
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"
          />

          <label className="mb-2 block text-sm text-slate-300">
            Source ou lien documentaire
          </label>
          <input
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Nom du média, institution ou adresse web"
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <label className="mb-2 block text-sm text-slate-300">
            Notes et résumé
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="Résumer le contenu et noter les éléments importants..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <button
            onClick={ajouterArchive}
            className="mt-4 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-400"
          >
            + Enregistrer l'archive
          </button>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">
            Mes archives ({archives.length})
          </h2>

          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher dans les archives..."
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <div className="mb-5 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setFiltre(item)}
                className={`rounded-full px-3 py-2 text-xs ${
                  filtre === item
                    ? "bg-emerald-500 font-bold text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {resultats.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              Aucune archive enregistrée pour le moment.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {resultats.map((archive) => (
                <article
                  key={archive.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <p className="text-xs font-bold text-emerald-400">
                    {archive.categorie} · {archive.date}
                  </p>
                  <h3 className="mt-2 font-bold">{archive.titre}</h3>
                  <p className="mt-3 text-sm text-slate-400">
                    Source : {archive.source}
                  </p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                    {archive.notes}
                  </p>
                  <button
                    onClick={() => supprimerArchive(archive.id)}
                    className="mt-4 rounded-lg border border-red-500/40 px-3 py-2 text-xs text-red-300 hover:bg-red-950"
                  >
                    Supprimer cette archive
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs leading-5 text-emerald-300">
          Sauvegarde automatique activée dans le navigateur de cet appareil.
          Évitez d'effacer les données du navigateur pour conserver vos archives.
        </p>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Mémoire documentaire et archives.
        </footer>
      </div>
    </main>
  );
}
