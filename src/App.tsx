import { useEffect } from 'react';
import { About } from './components/home/About';
import { Contact } from './components/home/Contact';
import { Hero } from './components/home/Hero';
import { NewsCase } from './components/home/NewsCase';
import { ResidentCase } from './components/home/ResidentCase';
import { SiteFooter } from './components/home/SiteFooter';
import { installPressFeedback } from './lib/motion';

function App() {
  useEffect(() => installPressFeedback(), []);

  return (
    <>
      <a className="skip" href="#work">
        プロジェクトへ移動
      </a>
      <Hero />
      <main>
        <NewsCase />
        <ResidentCase />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
