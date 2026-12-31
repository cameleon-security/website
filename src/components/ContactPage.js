import React,{useRef} from "react";
import { FaHome } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { FaAddressBook } from "react-icons/fa";
import emailjs from '@emailjs/browser';

import useMounted from '../useMounted';

export default function ContactPage() {
  const mounted = useMounted();
  const AgencyMap = mounted && require('./AgencyMap').default;

  const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm('service_ubpg8er', 'template_k23ef8i', form.current, '4NwpVF6XLEgTNHohr')
    .then((result) => {
      alert("Merci pour votre message, nous vous repondrons le plus tôt possible.");
      console.log(result.text);
      window.location.reload();
    }, (error) => {
        console.log(error.text);
    });
};

  return (
    <div className="bg-white">
      <div className="flex flex-col items-center bg-form-color py-10 bg-opacity-50">
        <h1 className="text-center text-3xl text-black font-bold">CONTACT</h1>
      </div>
      <p className="text-black text-center my-5 mx-3 font-semibold">
        La direction de Cameleon ainsi que nos enquêteurs de nos différentes
        agences sont à votre disposition
      </p>
      <div className="bg-form-color bg-opacity-25 p-3">
        <div className="grid md:grid-cols-2 mt-4">
          <div className="bg-grey md:mt-14 ">
            <p className="bg-white px-3 py-10 text-black text-md mt-2 mx-10 mb-10">
              <span className="inline-flex items-center">
                <FaHome className="mr-2" /> <b>Location :</b>
              </span>
              <br />
              34 RUES des Tabors - OASIS - Casablanca
              <br />
              <br />
              <span className="inline-flex items-center">
                <FaPhone className="mr-2" /> <b>Mobile :</b>
              </span>
              <br />
              0707-090823
              <br />
              <br />
              <span className="inline-flex items-center">
                <FaAddressBook className="mr-2" /> <b>Email :</b>
              </span>
              <br />
              consulting.cameleon@gmail.com
            </p>
          </div>
          <div className="md:mb-3 mb-10">
            <center>
              {mounted && <AgencyMap height="70vh" zoom={15} />}
            </center>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="text-center text-3xl text-black font-semibold mt-6">
          POUR PLUS DE SIMPLICITÉ
        </h2>
      </div>
      <p id="formSubTitle" className="text-center text-black mt-2">
        nous vous proposons également le formulaire ci-dessous:
      </p>
      <form className="shadow-md rounded pt-6 pb-8 mb-4 mx-4" ref={form} method="post" onSubmit={sendEmail}>
        <div className="flex flex-wrap mb-4 ml-10 mx-10">
          <div className="w-full md:w-1/2 px-4 mb-4 md:mb-0">
            <label
              className="block text-gray-700 font-bold mb-2 text-center md:text-start"
              htmlFor="field1"
            >
              Nom
            </label>
            <input
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="field1"
              type="text"
              placeholder="Enter Nom"
              required
              name="name"
            />
          </div>
          <div className="w-full md:w-1/2 px-4">
            <label
              className="block text-gray-700 font-bold mb-2 text-center md:text-start"
              htmlFor="field2"
            >
              Email
            </label>
            <input
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="field2"
              type="email"
              placeholder="Enter Email"
              required
              name="email"

            />
          </div>
        </div>
        <div className="flex flex-wrap -mx-4 mb-4 ml-10 mr-10">
          <div className="w-full px-4 mb-4 md:mb-2">
            <label
              className="block text-gray-700 font-bold mb-2 text-center md:text-start"
              htmlFor="field3"

            >
              Sujet
            </label>
            <input
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="field3"
              type="text"
              placeholder="Enter Sujet"
              required
              name="sujet"

            />
          </div>
          <div className="w-full px-4">
            <label
              className="block text-gray-700 font-bold mb-2 text-center md:text-start"
              htmlFor="field4"
            >
              Message
            </label>
            <textarea id="field4"
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Entrer message"
              name="message"
              style={{ height: "100px" }}
            ></textarea>
          </div>
        </div>
        <div className="flex justify-center">
          <input
            className="bg-cameleon-primary bg-opacity-40 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4"
            type="submit"
            value="Envoyer"
          />
        </div>
      </form>
    </div>
  );
}
