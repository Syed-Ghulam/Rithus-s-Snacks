import Header from "./components/Header";

import CategorySection from "./components/CategorySection";
import HeroSlider from "./components/HeroSlider";
import ProductSection from "./components/ProductSection";
import Banner from "./components/Banner";
export default function Home() {
  return (
     <>
        <HeroSlider />
        <CategorySection />
        <ProductSection />
        <Banner /> 
    </>
  );
}
