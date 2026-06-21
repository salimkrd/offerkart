import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Platforms from './components/Platforms.jsx';
import Categories from './components/Categories.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import CommunityCTA from './components/CommunityCTA.jsx';
import LatestDeals from './components/LatestDeals.jsx';
import About from './components/About.jsx';
import AffiliateDisclosure from './components/AffiliateDisclosure.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Platforms />
        <Categories />
        <HowItWorks />
        <WhyChoose />
        <CommunityCTA />
        <LatestDeals />
        <About />
        <AffiliateDisclosure />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
