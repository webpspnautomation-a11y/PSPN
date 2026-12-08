import gallery1 from "../../assets/gallery-1.jpg";
import gallery3 from "../../assets/gallery-3.jpg";
import gallery6 from "../../assets/gallery-6.jpg";
import gallery12 from "../../assets/gallery-12.jpg";
import gallery16 from "../../assets/gallery-16.jpg";
import gallery17 from "../../assets/gallery-17.jpg";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const GallerySection = () => {
  return (
    <section className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-8 md:pb-12 font-inter-tight">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-sm md:text-lg font-semibold tracking-widest text-[#011045]/46 uppercase block mb-1">
          View Our
        </span>
        <h2 className="text-2xl lg:text-5xl font-bold text-[#10111A]">
          Gallery
        </h2>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {/* ROW 1: First image 2 cols, next two 1 col each */}
        <img
          src={gallery6}
          alt="Gallery 1"
          className="col-span-2 rounded-xl object-cover w-full h-48 lg:h-56"
        />

        <img
          src={gallery1}
          alt="Gallery 2"
          className="col-span-1 rounded-xl object-cover w-full h-48 lg:h-56"
        />

        <img
          src={gallery3}
          alt="Gallery 3"
          className="col-span-1 rounded-xl object-cover w-full h-48 lg:h-56"
        />

        {/* ROW 2: First two 1 col each, last image 2 cols */}
        <img
          src={gallery12}
          alt="Gallery 4"
          className="col-span-1 rounded-xl object-cover w-full h-48 lg:h-56"
        />

        <img
          src={gallery16}
          alt="Gallery 5"
          className="col-span-1 rounded-xl object-cover w-full h-48 lg:h-56"
        />

        <img
          src={gallery17}
          alt="Gallery 6"
          className="col-span-2 rounded-xl object-cover w-full h-48 lg:h-56"
        />
      </div>

      {/* Button */}
      <div className="flex justify-end mt-10">
        <Link to="/gallery">
          <button
            className="
        order-4 relative inline-flex items-center
        pl-4 pr-8 lg:pr-16 py-3 lg:py-4
        text-white font-semibold tracking-widest
        bg-gradient-to-r from-[#020f3a] to-[#041a5f]
        shadow-lg
        clip-right-diagonal
        hover:brightness-160 hover:cursor-pointer transition-all duration-200 text-sm md:text-lg
      "
          >
            EXPLORE MORE <ArrowRight className="ml-2" />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default GallerySection;
