import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { Home } from './sections/Home';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Achievements } from './sections/Achievements';
import { Works } from './sections/Works';
import { Skills } from './sections/Skills';
import { Resume } from './sections/Resume';
import { useScrollSpy } from './hooks';
import { NAV_ITEMS } from './data/content';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const active = useScrollSpy(SECTION_IDS);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <TopNav active={active} />
      <main id="main" tabIndex={-1}>
        <Home />
        <Works />
        <About />
        <Skills />
        <Education />
        <Achievements />
        <Resume />
      </main>
      <Footer />
    </>
  );
}
