import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import {LanguageProvider } from './contexts/LanguageContext';
import { ToastProvider } from './contexts/ToastContext';
import { AdminPanelProvider } from './contexts/AdminPanelContext';
import { EventosProvider } from './contexts/EventosContext';
import { NewsletterProvider } from './contexts/NewsletterContext';

import './style.css';

import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/SobreNos/SobreNos';
import Graficos from './components/Graficos/Graficos';
import Partners from './components/Parceiros/Parceiros';
import Services from './components/Servicos/Servicos';
import Eventos from './components/Eventos/Eventos';
import Noticias from './components/Noticias/Noticias';
import Localizacao from './components/Localizacao/Localizacao';
import Admin from './components/Admin/Admin';
import ScrollToTopButton from './components/btnToTop/btnToTop'
import Footer from './components/Footer/Footer';



function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <AdminPanelProvider>
            <EventosProvider>
              <NewsletterProvider>
              <div className="app-container">
                <Header />
                <main>
                  <Hero />
                  <About />
                  <Graficos />
                  <Partners />
                  <Services />
                  <Eventos />
                  <Noticias />
                  <Localizacao />
                  <Admin />
                </main>
                <Footer />
                <ScrollToTopButton />
              </div>
              </NewsletterProvider>
            </EventosProvider>
          </AdminPanelProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;