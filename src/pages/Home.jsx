import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BestSellers from "../components/BestSellers";
import AboutSection from "../components/About";
import ChooseUs from "../components/ChooseUs";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <BestSellers />
      <AboutSection />
      <ChooseUs />
    </>
  );
}

export default Home;