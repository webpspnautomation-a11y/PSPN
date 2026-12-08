import Breadcrumb from "@/Global/Breadcrumb";
import galleyBg from "../assets/galleryBg.png";
import GallerySection from "@/Components/Gallery/GallerySection";

function Gallery() {
  return (
    <section className="w-full bg-slate-50 py-2 md:py-4">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 space-y-4 md:space-y-10">
        <Breadcrumb
          title="Gallery"
          subtitle="We Provide Solution for this type of applications."
          bgImage={galleyBg}
          textAlign="right"
        />
        <GallerySection />
      </div>
    </section>
  );
}

export default Gallery;
