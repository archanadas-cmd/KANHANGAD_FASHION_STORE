import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EditorialSections from "./components/EditorialSections";
import Services from "./components/Services";
import BrandStrip from "./components/BrandStrip";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EditorialSections />
        <Services />
        <BrandStrip />
      </main>
      <Footer />
    </>
  );
}
