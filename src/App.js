import { useEffect } from 'react';
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Logo from "./assets/logo.png";
import AppRouter from "./AppRouter";
import useMounted from './useMounted';
import { FloatingWhatsApp } from 'react-floating-whatsapp';

function App() {
  const mounted = useMounted();
  useEffect(() => {
    document.getElementById('root').removeAttribute('data-static');
  }, []);
  return (
    <main className="text-gray-400 bg-white body-font">
      <Navbar />
      <AppRouter />
      <Footer />
      {mounted && <FloatingWhatsApp phoneNumber={"+212707090823"} accountName={"Cameleon"} avatar={Logo} statusMessage={"En ligne"} chatMessage={"Bonjour, nous sommes à votre ecoute"}/>}
    </main>
  );
}

export default App;
