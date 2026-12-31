import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { updateHead } from './seo';
import ContactPage from './components/ContactPage';
import HomePage from './components/HomePage';
import NotFoundPage from './components/NotFound';
import ServicesPage from './components/ServicesPage';

export default function AppRouter() {
  const { pathname } = useLocation();
  useEffect(() => {
    updateHead(document, pathname);
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
