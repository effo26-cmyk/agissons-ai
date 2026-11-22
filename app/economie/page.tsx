
"use client";

import { useState } from "react";

const indicateurs = [
  {
    titre: "Recettes budgétaires",
    description: "Impôts, taxes et autres ressources de l'État.",
    unite: "FCFA",
  },
  {
    titre: "Dépenses publiques",
    description: "Dépenses exécutées par les administrations publiques.",
    unite: "FCFA",
  },
  {
    titre: "Dette publique",
    description: "Encours de la dette et service de la dette.",
    unite: "FCFA",
  },
  {
    titre: "Déficit budgétaire",
    description: "Écart entre les recettes et les dépenses.",
    unite: "FCFA",
  },
  {
    titre: "Marchés publics",
    description: "Attributions, montants et entreprises bénéficiaires.",
    unite: "FCFA",
  },
  {
    titre: "Projets publics",
    description: "Financement, calendrier et niveau d'exécution.",
    unite: "Suivi",
  },
];

export default function EconomiePage() {
  const [recherche, setRecherche] = useState("");
  const [sujet, setSujet] = useState("Tous");

  const sujets = ["Tous", "Budget", "Dette", "Marchés publics", "Projets"];

  const correspondances: Record<string, string[]> = {
    Budget: ["Recettes budgétaires", "Dépenses publiques", "Déficit budgétaire"],
    Dette: ["Dette publique"],
    "Marchés publics": ["Marchés publics"],
    Projets: ["Projets publics"],
  };

  const resultats = indicateurs.filter((item) => {
    const correspondRecherche =
      item.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      item.description.toLowerCase().includes(recherche.toLowerCase());

    const correspondSujet =
      sujet === "Tous" || correspondances[sujet]?.includes(item.titre);

    return correspondRecherche && correspondSujet;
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
          <h1 className="mt-2 text-3xl font-black">
            Économie & finances publiques
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Observer les finances publiques du Sénégal, analyser les budgets,
            suivre la dette et contrôler l'exécution des projets publics.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Observatoire économique et budgétaire
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Comparer les prévisions aux réalisations, vérifier les chiffres
            officiels et documenter l'utilisation des ressources publiques.
          </p>
        </section>

        <section className="mb-6">
          <label className="mb-2 block text-sm font-semibold">
            Rechercher un indicateur ou un sujet
          </label>
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Exemple : dette, recettes, dépenses, marchés publics..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm outline-none focus:border-emerald-500"
          />
        </section>

        <section className="mb-6">
          <h2 className="mb-3 font-bold">Domaines d'analyse</h2>
          <div className="flex flex-wrap gap-2">
            {sujets.map((item) => (
              <button
                key={item}
                onClick={() => setSujet(item)}
                className={`rounded-full px-4 py-2 text-sm ${
                  sujet === item
                    ? "bg-emerald-500 font-bold text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resultats.map((item) => (
            <article
              key={item.titre}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Indicateur de suivi
              </p>
              <h3 className="mt-3 text-lg font-bold">{item.titre}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {item.description}
              </p>
              <p className="mt-4 text-xs text-slate-500">
                Unité de suivi : {item.unite}
              </p>
            </article>
          ))}
        </section>

        {resultats.length === 0 && (
          <p className="rounded-xl border border-slate-800 p-6 text-center text-slate-400">
            Aucun résultat trouvé.
          </p>
        )}

        <section className="mt-8 rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <h2 className="font-bold text-amber-300">
            Méthode de vérification
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Chaque donnée devra être accompagnée de sa source, de sa date,
            de son unité et de son statut : prévision, engagement ou exécution.
            Aucun chiffre ne doit être présenté comme une dépense réalisée
            sans justificatif.
          </p>
        </section>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Observatoire économique et financier.
        </footer>
      </div>
    </main>
  );
}
