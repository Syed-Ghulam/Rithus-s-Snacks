import Header from "./components/Header";

import CategorySection from "./components/CategorySection";
import HeroSlider from "./components/HeroSlider";
import ProductSection from "./components/ProductSection";
import Banner from "./components/Banner";
import Pledge from "./components/Pledge";
import Tradition from "./components/Tradition";
import Features from "./components/Features";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
export default function Home() {
  return (
     <>
        <HeroSlider />
        <CategorySection />
        <ProductSection />
        <Banner /> 
        <Pledge />
        <Tradition />
        <Features />
        <Feedback />
        <Footer />
    </>
  );
}
