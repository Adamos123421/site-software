import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Works from './components/Works.jsx';
import Parcours from './components/Parcours.jsx';
import Contact from './components/Contact.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import { THEMES, WORKS } from './data/content.js';

export default function App() {
  return (
    <>
      <a className="skip" href="#competences">Aller au contenu</a>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Works id="travaux" title="Réalisations" works={WORKS} themes={THEMES} />
        <Parcours />
        <Contact />
      </main>
      <footer>Adam Sirri · 2026</footer>
      <ChatWidget />
    </>
  );
}
