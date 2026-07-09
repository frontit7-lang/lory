import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import BestSellers from "../../components/BestSellers/BestSellers";
import WhyChoose from "../../components/WhyChoose/WhyChoose";
import Testimonials from "../../components/Testimonials/Testimonials";




function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <BestSellers />
      <WhyChoose />
      <Testimonials />
    </>
  );
}

export default Home;