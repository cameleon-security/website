import { useEffect } from "react";
import Casablanca from "../assets/casablanca.jpg";
import Surveillance from "../assets/surveillance.png";
import Consulting from "../assets/consulting.jpg";
import "../css/ServicesPart.css";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from 'react-router-dom';


export default function ServicesPart() {
  const { ref, inView } = useInView({ triggerOnce: true, fallbackInView: true });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <div
      ref={ref}
      id="servicesDiv"
      className="grid py-2 grid-cols-1 mx-12 sm:mx-20 md:grid-cols-3 md:mx-4 gap-4 bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={controls}
        exit={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6 }}
        variants={{
          visible: { opacity: 1, y: 0 },
        }}
        className="rounded-lg shadow-md flex flex-col p-4 h-full bg-form-color bg-opacity-50 "
      >
        <h2 className="text-xl text-black font-bold mb-4 text-center">
          SURVEILLANCE, ENQUÊTE,
          <br /> RECHERCHE
        </h2>
        <img
          src={Surveillance}
          alt="Carte, boussole et appareil photographique"
          className="services mb-4 mx-auto"
        />
        <p className="text-black text-center flex-grow">
          Toutes enquêtes et filatures, divorces, privées, industrielles et
          commerciales...
        </p>
        <div className="mt-10 flex justify-center mb-2">
          <Link to="/contact" replace aria-label="Plus d’info sur une enquête : contacter CAMELEON" className="inline-block bg-cameleon-primary bg-opacity-40 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
            Plus d'info
          </Link>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={controls}
        transition={{ duration: 1.6 }}
        exit={{ opacity: 1, y: 0 }}
        variants={{
          visible: { opacity: 1, y: 0 },
        }}
        className="rounded-lg shadow-md flex flex-col p-4 h-full bg-form-color bg-opacity-50 "
      >
        <h2 className="text-xl text-black font-bold mb-4 text-center">
          SERVICES AUX ENTREPRISES ET PARTICULIERS
        </h2>
        <img
          src={Consulting}
          alt="Entretien autour d’un dossier"
          className="services mb-4 mx-auto"
        />
        <p className="text-black text-center flex-grow">
          L'Agence Cameleon Détective propose différentes services que
          vous soyez un particulier ou un chef d'entreprise
        </p>
        <div className="mt-10 flex justify-center mb-2">
          <Link to="/contact" replace aria-label="Plus d’info sur les services aux entreprises et particuliers : contacter CAMELEON" className="inline-block bg-cameleon-primary bg-opacity-40 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
            Plus d'info
          </Link>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={controls}
        exit={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6 }}
        variants={{
          visible: { opacity: 1, y: 0 },
        }}
        className="rounded-lg shadow-md flex flex-col p-4 h-full bg-form-color bg-opacity-50 "
      >
        <h2 className="text-xl text-black font-bold mb-4 text-center">
          DÉTECTIVE PRIVÉ CASABLANCA <br />
          MAROC
        </h2>
        <img
          src={Casablanca}
          alt="Casablanca et la mosquée Hassan II au crépuscule"
          className="services mb-4 mx-auto"
        />
        <p className="text-black text-center">
          Intervention Casablanca et au Maroc Notre agence de détective
          privée est sur Casablanca Confidentialité absolue, contact
          permanent au 0707-090823
        </p>
        <div className="mt-10 flex justify-center mb-2">
          <Link to="/contact" replace aria-label="Plus d’info sur une intervention à Casablanca : contacter CAMELEON" className="inline-block bg-cameleon-primary bg-opacity-40 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
            Plus d'info
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
