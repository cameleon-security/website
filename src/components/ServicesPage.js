import React from "react";
import Contact from "./Contact";

export default function ServicesPage() {
  return (
    <div className="bg-white items-center">
      <div className="flex flex-col items-center bg-form-color py-10 bg-opacity-50">
        <h1 className="text-center text-3xl text-black font-bold">SERVICES</h1>
      </div>
      <div className="my-10 mx-4">
        <div>
          <h2 className=" text-2xl text-black font-semibold mt-3">
            SERVICES AUX PARTICULIERS
          </h2>
          <p className="text-lg text-black mt-3">
            ✓ Surveillances Adultère <br />
            ✓ Surveillances Affaire conjugale <br />
            ✓ Surveillances Contrôle emploi du temps <br />
            ✓ Enquêtes Moralité Avant mariage <br />
            ✓ Enquêtes Garde d’enfants <br />
            ✓ Recherches Personne disparue <br />
            ✓ Recherches Patrimoine / Débiteur <br />
            ✓ Recherches Témoins / Fugue / Abus de confiance <br />
          </p>
        </div>
        <div>
          <h2 className="text-2xl text-black font-semibold mt-6">
            DÉPARTEMENT PROFESSIONNEL
          </h2>
          <p className="text-lg text-black mt-3">
            ✓ Surveillances Vérification de la légitimité / de l’arrêt de
            travail/Affaire prud’hommale <br />
            ✓ Surveillances Concurrence déloyale / Détournement / vol de
            marchandises/ Espionnage industriel & commercial <br />
            ✓ Enquêtes Industrielle & commerciale Pré-embauche /Géolocalisation{" "}
            <br />
            ✓ Recherches Domicile / employeur Dirigeant de société <br />
            ✓ Recherches Bien / Véhicule / Détection de microphones <br />
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
}
