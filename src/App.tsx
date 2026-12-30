import Header from './components/Header';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import Services from './components/Services';
import Process from './components/Process';
import Skills from './components/Skills';
import Recognition from './components/Recognition';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Commercial engineering portfolio flow for UK, EU, and global B2B clients:
 *
 *   positioning (hero) → shipped proof (work) → buyable packages (services) →
 *   delivery process → technical stack (skills) → awards (recognition) →
 *   engineering approach (about) → direct contact.
 */
export default function App() {
  return (
    <div className="bg-surface min-h-screen">
      <Header />
      <main>
        <Hero />
        <WorkSection />
        <Services />
        <Process />
        <Skills />
        <Recognition />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
