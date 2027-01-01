import content from './data/content.json';
import Architecture from './components/Architecture/Architecture.jsx';
import Career from './components/Career/Career.jsx';
import Contact from './components/Contact/Contact.jsx';
import Cursor from './components/Cursor/Cursor.jsx';
import Disciplines from './components/Disciplines/Disciplines.jsx';
import Footer from './components/Footer/Footer.jsx';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import MlopsLoop from './components/MlopsLoop/MlopsLoop.jsx';
import Projects from './components/Projects/Projects.jsx';
import RosGraph from './components/RosGraph/RosGraph.jsx';
import Skills from './components/Skills/Skills.jsx';
import Stats from './components/Stats/Stats.jsx';

export default function App() {
  const c = content;
  return (
    <>
      <Cursor />
      <Header logo={c.meta.logo} nav={c.nav} ariaLabel={c.ui.nav.ariaLabel} />
      <main>
        <Hero hero={c.hero} />
        <Stats stats={c.stats} skills={c.skills} ariaLabel={c.ui.stats.ariaLabel} />
        <Disciplines data={c.disciplines} ui={c.ui.disciplines} />
        <Career data={c.career} ariaLabel={c.ui.career.ariaLabel} />
        <Projects data={c.projects} />
        <Architecture data={c.architecture} ui={c.ui.architecture} />
        <MlopsLoop data={c.mlops} ui={c.ui.mlops} />
        <RosGraph data={c.robotics} ui={c.ui.robotics} />
        <Skills data={c.skills} />
        <Contact data={c.contact} ui={c.ui.contact} />
      </main>
      <Footer data={c.footer} />
    </>
  );
}
