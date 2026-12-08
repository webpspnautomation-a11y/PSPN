import { useState } from "react";
import { motion, easeInOut } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import imgEpack from "../../assets/epack.webp";
import imgEpackLite from "../../assets/epackLite.webp";
import imgEPower from "../../assets/epower.webp";
import imgDinAMite from "../../assets/dinamite.png";
import imgAspyreDT from "../../assets/aspyre.png";
import imgUltramic from "../../assets/ULTRAMIC ceramic heaters.webp";
import img3200i from "../../assets/3200i.webp";
import img32ENG from "../../assets/32h8e.webp";
import imgUltraSlimPak from "../../assets/UltraSlimPak.webp";
import imgUltraSlimPakII from "../../assets/SlimPakII.webp";
import imgEycon from "../../assets/Eycon_10_20.webp";
import imgT2550 from "../../assets/T2550.webp";
import imgT2750 from "../../assets/T2750.webp";
import imgEPLC400 from "../../assets/E-PLC400.webp";
import series2704 from "../../assets/2704.png";
import series2604 from "../../assets/2604.webp";
import series3500 from "../../assets/3500.webp";
import epc3000 from "../../assets/epc3000.webp";
import mini8 from "../../assets/mini8.webp";
import f4t from "../../assets/f4t.png";
import img6100E from "../../assets/6100e.webp";
import img6100A from "../../assets/6100a.webp";
import img6000XIO from "../../assets/6000xio.webp";
import imgNanodac from "../../assets/nanodac.webp";
import imgVersadac from "../../assets/versadac.webp";
import series3200 from "../../assets/3200.jpg";
import piccolo from "../../assets/piccolo.webp";
import pmPlus from "../../assets/PMPLUS.png";
import pmLegacy from "../../assets/PMLEGACY.png";
import imgAirRefPanel from "../../assets/AirRef.webp";
import imgAP1Probe from "../../assets/ap1x-probe.jpg";
import imgRTD from "../../assets/rtd2_480.webp";
import imgThermocouple from "../../assets/general_tc_480.png";
import imgCodesys from "../../assets/codesys.webp";
import imgITools from "../../assets/itools.webp";
import imgDataReviewer from "../../assets/Data-Reviewer-screen-for-product-page_new.webp";
import imgEfit from "../../assets/EFit.webp";
import imgEswitch from "../../assets/eswitch.webp";
import imgNozzle from "../../assets/nozzle.png";
import imgRadiant from "../../assets/radiant.png";
import imgStripClamp from "../../assets/strip.png";
import imgTubular from "../../assets/tubular.png";
import imgFluid from "../../assets/fluid.png";
import imgSpeciliaty from "../../assets/specialityHeater.png";
import imgAir from "../../assets/airHeater.png";
import imgCartridge from "../../assets/Cartridge Insertion Heaters.png";
import imgBarrel from "../../assets/Band Barrel Heaters.png";
import imgHigh from "../../assets/High-Temperature Heaters.png";
import imgImmersion from "../../assets/Immersion Heaters.png";

import imgProsonic from "../../assets/proline.jpg";
import imgPromass from "../../assets/prolineK10.jpg";
import imgPromag from "../../assets/prolineP300.jpg";
import imgSTG700 from "../../assets/ST700.webp";
import imgSTG800 from "../../assets/STG800.webp";
import imgSTD700 from "../../assets/STD700.webp";
import imgSTD800 from "../../assets/std800.webp";
import imgSTT3000 from "../../assets/stt3000.webp";
import imgSTT650 from "../../assets/STT650.webp";
import imgSTT850 from "../../assets/STT850.webp";
import imgSTT700 from "../../assets/STT700.webp";
import imgSTT750 from "../../assets/STT750.webp";
import imgDinAMiteC from "../../assets/dinamiteC.png";
import imgDinAMiteD from "../../assets/dinamiteD.png";
import imgDinAMiteB from "../../assets/dinamiteB.png";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      url: series3200,
      title: "3200",
    },
    {
      id: 2,
      url: piccolo,
      title: "Piccolo",
    },
    {
      id: 3,
      url: pmPlus,
      title: "PM PLUS",
    },
    {
      id: 4,
      url: pmLegacy,
      title: "PM LEGACY",
    },
    {
      id: 5,
      url: series2704,
      title: "2704",
    },
    {
      id: 6,
      url: series2604,
      title: "2604",
    },
    {
      id: 7,
      url: series3500,
      title: "3500",
    },
    {
      id: 8,
      url: epc3000,
      title: "EPC3000",
    },
    {
      id: 9,
      url: mini8,
      title: "Mini8",
    },
    {
      id: 10,
      url: f4t,
      title: "F4T",
    },
    {
      id: 11,
      url: img3200i,
      title: "3200i",
    },
    {
      id: 12,
      url: img32ENG,
      title: "32ENG",
    },
    {
      id: 14,
      url: img6100E,
      title: "6100E",
    },
    {
      id: 15,
      url: img6100A,
      title: "6100A & 6180A",
    },
    {
      id: 16,
      url: img6000XIO,
      title: "6000XIO",
    },
    {
      id: 17,
      url: imgNanodac,
      title: "Nanodac",
    },
    {
      id: 18,
      url: imgVersadac,
      title: "Versadac",
    },
    {
      id: 19,
      url: imgEpack,
      title: "Epack",
    },
    {
      id: 20,
      url: imgEpackLite,
      title: "Epack Lite",
    },
    {
      id: 21,
      url: imgEPower,
      title: "EPower",
    },
    {
      id: 22,
      url: imgAspyreDT,
      title: "Aspyre DT",
    },
    {
      id: 22,
      url: imgDinAMite,
      title: "DIN-A-MITE A",
    },
    {
      id: 23,
      url: imgDinAMiteB,
      title: "DIN-A-MITE B",
    },

    {
      id: 24,
      url: imgDinAMiteC,
      title: "DIN-A-MITE C",
    },
    {
      id: 25,
      url: imgDinAMiteD,
      title: "DIN-A-MITE D",
    },
    {
      id: 27,
      url: imgEfit,
      title: "Efit",
    },
    {
      id: 28,
      url: imgEswitch,
      title: "Eswitch",
    },
    {
      id: 29,
      url: imgEycon,
      title: "Eycon 10/20 Visual Supervisor",
    },
    {
      id: 30,
      url: imgT2550,
      title: "T2550",
    },
    {
      id: 31,
      url: imgT2750,
      title: "T2750",
    },
    {
      id: 32,
      url: imgEPLC400,
      title: "E+PLC 400",
    },
    {
      id: 33,
      url: imgNozzle,
      title: "Nozzle Heaters",
    },
    {
      id: 34,
      url: imgRadiant,
      title: "Radiant Heaters",
    },
    {
      id: 35,
      url: imgUltramic,
      title: "ULTRAMIC Advanced Ceramic Heaters",
    },
    {
      id: 36,
      url: imgStripClamp,
      title: "Strip and Clamp-On Heaters",
    },
    {
      id: 37,
      url: imgTubular,
      title: "Tubular Heaters",
    },
    {
      id: 38,
      url: imgFluid,
      title: "Fluid Delivery Heaters",
    },
    {
      id: 39,
      url: imgSpeciliaty,
      title: "Specialty Heaters",
    },
    {
      id: 40,
      url: imgAir,
      title: "Air Heaters",
    },
    {
      id: 41,
      url: imgCartridge,
      title: "Cartridge / Insertion Heaters",
    },
    {
      id: 42,
      url: imgBarrel,
      title: "Band / Barrel Heaters",
    },
    {
      id: 43,
      url: imgHigh,
      title: "High-Temperature Heaters",
    },
    {
      id: 44,
      url: imgImmersion,
      title: "Immersion Heaters",
    },
    {
      id: 45,
      url: imgUltraSlimPak,
      title: "Ultra Slim Pak",
    },
    {
      id: 46,
      url: imgUltraSlimPakII,
      title: "Ultra Slim Pak II",
    },
    {
      id: 47,
      url: imgAirRefPanel,
      title: "AirRef Panel",
    },
    {
      id: 48,
      url: imgAP1Probe,
      title: "AP1 In-Situ Carbon Probe",
    },
    {
      id: 49,
      url: imgRTD,
      title: "RTDs (Resistance Temperature Detectors)",
    },
    {
      id: 50,
      url: imgThermocouple,
      title: "Thermocouples",
    },
    {
      id: 51,
      url: imgITools,
      title: "iTools",
    },
    {
      id: 52,
      url: imgDataReviewer,
      title: "Data Reviewer",
    },
    {
      id: 53,
      url: imgCodesys,
      title: "Codesys",
    },
    {
      id: 54,
      url: imgProsonic,
      title: "Proline Prosonic Flow G 300/500",
    },
    {
      id: 55,
      url: imgPromass,
      title: "Proline Promass K 10",
    },
    {
      id: 56,
      url: imgPromag,
      title: "Proline Promag P 300 Electromagnetic Flowmeter",
    },
    {
      id: 57,
      url: imgSTG700,
      title: "STG 700",
    },
    {
      id: 58,
      url: imgSTG800,
      title: "STG 800",
    },
    {
      id: 59,
      url: imgSTD700,
      title: "STD 700",
    },
    {
      id: 60,
      url: imgSTD800,
      title: "STD 800",
    },
    {
      id: 61,
      url: imgSTT3000,
      title: "STT 3000",
    },
    {
      id: 62,
      url: imgSTT650,
      title: "STT 650",
    },
    {
      id: 63,
      url: imgSTT850,
      title: "STT 850",
    },
    {
      id: 64,
      url: imgSTT700,
      title: "STT 700",
    },
    {
      id: 65,
      url: imgSTT750,
      title: "STT 750",
    },
  ];

  const handlePrev = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null && selectedImage < galleryImages.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  // Card animation variant
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: easeInOut,
      },
    },
  };

  return (
    <section className="w-full bg-transparent px-4 py-0 md:p-0">
      <div className="max-w-[1920px] mx-auto">
        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
                margin: "-50px",
              }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              onClick={() => setSelectedImage(index)}
              className="cursor-pointer transition-all duration-300 bg-transparent"
              style={{
                boxShadow: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* IMAGE */}
              <div className="overflow-hidden bg-white">
                <motion.img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-[250px] object-contain"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* TITLE */}
              <div className="p-3">
                <p className="text-center text-sm md:text-base lg:text-xl font-medium text-[#141414] leading-snug">
                  {image.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* IMAGE MODAL */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
        >
          {/* CLOSE */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-[#ed1d24] transition"
          >
            <X size={26} />
          </button>

          {/* PREV */}
          {selectedImage > 0 && (
            <button
              onClick={handlePrev}
              className="absolute left-6 text-white hover:text-[#ed1d24] transition"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* NEXT */}
          {selectedImage < galleryImages.length - 1 && (
            <button
              onClick={handleNext}
              className="absolute right-6 text-white hover:text-[#ed1d24] transition"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* IMAGE */}
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl max-h-[90vh] px-6"
          >
            <img
              src={galleryImages[selectedImage].url}
              alt={galleryImages[selectedImage].title}
              className="w-full h-full object-contain"
            />
            <p className="text-center text-white mt-4 text-sm">
              {selectedImage + 1} / {galleryImages.length}
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;
