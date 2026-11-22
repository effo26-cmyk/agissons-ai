
"use client";

import { useEffect, useState } from "react";

type Dossier = {
  id: number;
  titre: string;
  description: string;
  rubrique: string;
};

const rubriques = [
  "Tous les dossiers",
  "Marchés publics",
  "Finances publiques",
  "Déclarations politiques",
  "Documents officiels",
  "Affaires judiciaires",
];

export default function InvestigationPage() {
  const [rubrique, setRubrique] = useState("Tous les dossiers");
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [charge, setCharge] = useState(false);

  useEffect(() => {
    try {
      const donnees = localStorage.getItem("agissons-dossiers");
      if (donnees) {
        setDossiers(JSON.parse(donnees));
      }
    } catch {
      console.error("Impossible de charger les dossiers.");
    }
    setCharge(true);
  }, []);

  useEffect(() => {
    if (charge) {
      localStorage.setItem("agissons-dossiers", JSON.stringify(dossiers));
    }
  }, [dossiers, charge]);

  function ajouterDossier() {
    if (!titre.trim() || !description.trim()) return;

    const nouveauDossier: Dossier = {
      id: Date.now(),
      titre: titre.trim(),
      description: description.trim(),
      rubrique,
    };

    setDossiers((anciens) => [...anciens, nouveauDossier]);
    setTitre("");
    setDescription("");
  }

  function supprimerDossier(id: number) {
    setDossiers((anciens) =>
      anciens.filter((dossier) => dossier.id !== id)
    );
  }

  const dossiersFiltres = dossiers.filter(
    (dossier) =>
      rubrique === "Tous les dossiers" || dossier.rubrique === rubrique
  );

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sm text-emerald-400">
          ← Retour au tableau de bord
        </a>

        <header className="mb-8 mt-6">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            AGISSONS AI
          </p>
          <h1 className="mt-2 text-3xl font-black">Investigation</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Constituer, documenter et conserver les dossiers d'investigation.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
          <h2 className="text-xl font-bold text-emerald-400">
            Centre d'investigation
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Organiser les faits, les documents et les éléments à vérifier.
          </p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="mb-4 text-lg font-bold">Créer un dossier</h2>

          <label className="mb-2 block text-sm text-slate-300">
            Titre du dossier
          </label>
          <input
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Exemple : Exécution du budget 2026"
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <label className="mb-2 block text-sm text-slate-300">
            Rubrique
          </label>
          <select
            value={rubrique}
            onChange={(e) => setRubrique(e.target.value)}
            className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm"
          >
            {rubriques.slice(1).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label className="mb-2 block text-sm text-slate-300">
            Notes et éléments à vérifier
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Décrivez le sujet, les faits connus et les sources à consulter..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-emerald-500"
          />

          <button
            onClick={ajouterDossier}
            className="mt-4 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-400"
          >
            + Ajouter le dossier
          </button>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold">
            Mes dossiers ({dossiers.length})
          </h2>

          <div className="mb-5 flex flex-wrap gap-2">
            {rubriques.map((item) => (
              <button
                key={item}
                onClick={() => setRubrique(item)}
                className={`rounded-full px-3 py-2 text-xs ${
                  rubrique === item
                    ? "bg-emerald-500 font-bold text-slate-950"
                    : "border border-slate-700 bg-slate-900 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {dossiersFiltres.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              Aucun dossier enregistré dans cette rubrique.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {dossiersFiltres.map((dossier) => (
                <article
                  key={dossier.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <p className="text-xs font-bold text-emerald-400">
                    {dossier.rubrique}
                  </p>
                  <h3 className="mt-2 font-bold">{dossier.titre}</h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm text-slate-400">
                    {dossier.description}
                  </p>
                  <button
                    onClick={() => supprimerDossier(dossier.id)}
                    className="mt-4 rounded-lg border border-red-500/40 px-3 py-2 text-xs text-red-300 hover:bg-red-950"
                  >
                    Supprimer ce dossier
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs leading-5 text-emerald-300">
          Sauvegarde automatique activée dans le navigateur de cet appareil.
          Évitez d'effacer les données du navigateur si vous souhaitez conserver
          vos dossiers.
        </p>

        <footer className="mt-8 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
          AGISSONS AI — Documentation et investigation.
        </footer>
      </div>
    </main>
  );
}
