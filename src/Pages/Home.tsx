import AboutUsSection from "@/Components/Home/AboutUsSection";
import Banner from "@/Components/Home/Banner";
// import GallerySection from "@/Components/Home/GallerySection";
import Hero from "@/Components/Home/Hero";
import ValuedCustomers from "@/Components/Home/ValuedCustomers";
import { VisionMission } from "@/Components/Home/VisionMission";

function Home() {
  return (
    <div>
      <Banner />
      <Hero />
      <AboutUsSection />
      <VisionMission />
      <ValuedCustomers />
      {/* <GallerySection /> */}
    </div>
  );
}

export default Home;
