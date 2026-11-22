
"use client";

import { useState } from "react";

const institutions = [
  {
    nom: "Présidence de la République",
    domaine: "Exécutif",
    mission: "Suivre les décisions, communiqués et orientations de la Présidence.",
  },
  {
    nom: "Primature",
    domaine: "Exécutif",
    mission: "Suivre l'action du Premier ministre et la coordination gouvernementale.",
  },
  {
    nom: "Assemblée nationale",
    domaine: "Législatif",
    mission: "Suivre les travaux parlementaires, questions, commissions et votes.",
  },
  {
    nom: "Conseil constitutionnel",
    domaine: "Institutions judiciaires",
    mission: "Documenter les décisions et avis constitutionnels.",
  },
  {
    nom: "Cour des comptes",
    domaine: "Contrôle public",
    mission: "Suivre les rapports, audits et contrôles des finances publiques.",
  },
  {
    nom: "Conseil économique, social et environnemental",
    domaine: "Consultatif",
    mission: "Suivre les avis et recommandations sur les politiques publiques.",
  },
];

export default function InstitutionsPage() {
  const [recherche, setRecherche] = useState("");
  const [domaine, setDomaine] = useState("Tous");

  const domaines = ["Tous", ...Array.from(new Set(institutions.map((item) => item.domaine)))];

  const resultats = institutions.filter((item) => {
    const correspondRecherche =
      item.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      item.mission.toLowerCase().includes(recherche.toLowerCase());

    const correspondDomaine =
      domaine === "Tous" || item.domaine === domaine;

    return correspondRecherche && correspondDomaine;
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
          <h1 className="mt-2 text-3xl font-black">Veille institutionnelle</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Cartographier les institutions du Sénégal, suivre leurs missions,
            leurs décisions et leur fonctionnement.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Observatoire des institutions
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Un espace de documentation pour comprendre le rôle des institutions
            et suivre l'exercice des responsabilités publiques.
          </p>
        </section>

        <section className="mb-6">
          <label className="mb-2 block text-sm font-semibold">
            Rechercher une institution
          </label>
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Exemple : Assemblée nationale, Cour des comptes..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm outline-none focus:border-emerald-500"
          />
        </section>

        <section className="mb-6">
          <h2 className="mb-3 font-bold">Filtrer par domaine</h2>
          <div className="flex flex-wrap gap-2">
            {domaines.map((item) => (
              <button
                key={item}
                onClick={() => setDomaine(item)}
                className={`rounded-full px-4 py-2 text-sm ${
                  domaine === item
                    ? "bg-emerald-500 font-bold text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {resultats.map((item) => (
            <article
              key={item.nom}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {item.domaine}
              </p>
              <h3 className="mt-3 text-lg font-bold">{item.nom}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {item.mission}
              </p>
            </article>
          ))}
        </section>

        {resultats.length === 0 && (
          <p className="rounded-xl border border-slate-800 p-6 text-center text-slate-400">
            Aucune institution trouvée.
          </p>
        )}

        <p className="mt-8 rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs leading-5 text-amber-300">
          Version initiale : cette liste est indicative. Les informations et
          les décisions ne sont pas encore récupérées automatiquement.
        </p>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Observatoire institutionnel du Sénégal.
        </footer>
      </div>
    </main>
  );
}
