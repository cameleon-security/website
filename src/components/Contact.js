import React,{useEffect} from "react";
import "../css/Contact.css";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { InView, useInView } from "react-intersection-observer";

import useMounted from '../useMounted';

export default function Contact() {

  const mounted = useMounted();
  const AgencyMap = mounted && require('./AgencyMap').default;

  const { ref, inView } = useInView();
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <div className="bg-form-color bg-opacity-50 p-3" ref={ref}>
      <div className="grid md:grid-cols-2 mt-4">
        <div className="bg-grey md:mt-20 ">
          <h2 className="text-center text-black text-2xl md:text-3xl mx-10 font-bold">
            Contact
          </h2>
          <p class="text-center text-black text-md mt-2 mx-10 mb-10">
            Addresse : 34 RUES des Tabors - OASIS - Casablanca
            <br />
            Mobile : (+212) 0707-090823

            <br />
            Email :  consulting.cameleon@gmail.com

            <br />
          </p>
        </div>
        <AnimatePresence>{
          InView &&(
            <motion.div
            transition={{ duration: 2 }}
            initial={{ opacity: 0 }}
            animate={controls}
            exit={{ opacity: 0 }}
            variants={{
              visible: { opacity: 1 },
            }}
            className="md:mb-3 mb-10">
            <center>
              {mounted && <AgencyMap height="60vh" zoom={17} />}
            </center>
          </motion.div>
          )
        }</AnimatePresence>
      </div>
    </div>
  );
}
