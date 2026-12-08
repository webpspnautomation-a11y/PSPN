// import imgFirerod from "../../assets/firerod.png";
// import imgFlangeImmersion from "../../assets/Flange Immersion Heaters.webp";
// import imgFluentInline from "../../assets/FLUENT® In-line Heater.png";
// import imgScrewPlug from "../../assets/Screw_plug.webp";
import imgUltramic from "../../assets/ULTRAMIC ceramic heaters.webp";
// import imgDuctHeater from "../../assets/Duct Heaters.png";
// import imgCirculation from "../../assets/Circulation Heaters.png";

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

// import pdfFirerod from "../../assets/pdf/FIREROD Cartridge Specification Sheet.pdf";
// import pdfFlangeImmersion from "../../assets/pdf/Flange Immersion Heaters Specification Sheet.pdf";
// import pdfFluentInline from "../../assets/pdf/FLUENT In-Line Heater Specification Sheet.pdf";
// import pdfScrewPlug from "../../assets/pdf/Screw Plug Immersion Heaters - Specification Sheet.pdf";
import pdfUltramic from "../../assets/pdf/ULTRAMIC® Advanced Ceramic Heaters.pdf";
// import pdfDuctHeater from "../../assets/pdf/Duct Heaters Specification Sheet.pdf";
// import pdfCirculation from "../../assets/pdf/Circulation Heaters Specification Sheet.pdf";

import pdfNozzle from "../../assets/pdf/Nozzle0124.pdf";
import pdfRadiant from "../../assets/pdf/Radiant0124.pdf";
import pdfStripClamp from "../../assets/pdf/Clam-on0124.pdf";
import pdfTubular from "../../assets/pdf/Tubular0124.pdf";
import pdfFluid from "../../assets/pdf/Fluid Delivery0124.pdf";
import pdfSpeciliaty from "../../assets/pdf/Specialty0226.pdf";
import pdfAir from "../../assets/pdf/Air0124.pdf";
import pdfCartridge from "../../assets/pdf/Cartridge0124.pdf";
import pdfBarrel from "../../assets/pdf/Barrel0124.pdf";
import pdfHigh from "../../assets/pdf/High-temp0124.pdf";
import pdfImmersion from "../../assets/pdf/Immersion0124.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/* Display Category Name:
"Heaters"
*/

export const heatersData: Product[] = [
  // {
  //   id: "ht-1",
  //   imageUrl: imgFirerod,
  //   title: "FIREROD® Cartridge Heaters",
  //   imageAlt: "FIREROD Cartridge Heaters",
  //   pdfUrl: pdfFirerod,
  // },
  // {
  //   id: "ht-2",
  //   imageUrl: imgFlangeImmersion,
  //   title: "Flange Immersion Heaters",
  //   imageAlt: "Flange Immersion Heaters",
  //   pdfUrl: pdfFlangeImmersion,
  // },
  // {
  //   id: "ht-3",
  //   imageUrl: imgFluentInline,
  //   title: "FLUENT® In-line Heater",
  //   imageAlt: "FLUENT In-line Heater",
  //   pdfUrl: pdfFluentInline,
  // },
  // {
  //   id: "ht-4",
  //   imageUrl: imgScrewPlug,
  //   title: "Screw Plug Immersion Heaters",
  //   imageAlt: "Screw Plug Immersion Heaters",
  //   pdfUrl: pdfScrewPlug,
  // },

  // {
  //   id: "ht-6",
  //   imageUrl: imgDuctHeater,
  //   title: "Duct Heaters",
  //   imageAlt: "Duct Heaters",
  //   pdfUrl: pdfDuctHeater,
  // },
  // {
  //   id: "ht-7",
  //   imageUrl: imgCirculation,
  //   title: "Circulation Heaters",
  //   imageAlt: "Circulation Heaters",
  //   pdfUrl: pdfCirculation,
  // },
  {
    id: "ht-8",
    imageUrl: imgNozzle,
    title: "Nozzle Heaters",
    imageAlt: "Nozzle Heaters",
    pdfUrl: pdfNozzle,
  },
  {
    id: "ht-9",
    imageUrl: imgRadiant,
    title: "Radiant Heaters",
    imageAlt: "Radiant Heaters",
    pdfUrl: pdfRadiant,
  },
  {
    id: "ht-5",
    imageUrl: imgUltramic,
    title: "ULTRAMIC Advanced Ceramic Heaters",
    imageAlt: "ULTRAMIC Ceramic Heaters",
    pdfUrl: pdfUltramic,
  },
  {
    id: "ht-10",
    imageUrl: imgStripClamp,
    title: "Strip and Clamp-On Heaters",
    imageAlt: "Strip and Clamp-On Heaters",
    pdfUrl: pdfStripClamp,
  },
  {
    id: "ht-11",
    imageUrl: imgTubular,
    title: "Tubular Heaters",
    imageAlt: "Tubular Heaters",
    pdfUrl: pdfTubular,
  },
  {
    id: "ht-12",
    imageUrl: imgFluid,
    title: "Fluid Delivery Heaters",
    imageAlt: "Fluid Delivery Heaters",
    pdfUrl: pdfFluid,
  },
  {
    id: "ht-13",
    imageUrl: imgSpeciliaty,
    title: "Specialty Heaters",
    imageAlt: "Specialty Heaters",
    pdfUrl: pdfSpeciliaty,
  },
  {
    id: "ht-14",
    imageUrl: imgAir,
    title: "Air Heaters",
    imageAlt: "Air Heaters",
    pdfUrl: pdfAir,
  },
  {
    id: "ht-15",
    imageUrl: imgCartridge,
    title: "Cartridge / Insertion Heaters",
    imageAlt: "Cartridge/Insertion Heaters",
    pdfUrl: pdfCartridge,
  },
  {
    id: "ht-16",
    imageUrl: imgBarrel,
    title: "Band / Barrel Heaters",
    imageAlt: "Band/Barrel Heaters",
    pdfUrl: pdfBarrel,
  },
  {
    id: "ht-17",
    imageUrl: imgHigh,
    title: "High-Temperature Heaters",
    imageAlt: "High-Temperature Heaters",
    pdfUrl: pdfHigh,
  },
  {
    id: "ht-18",
    imageUrl: imgImmersion,
    title: "Immersion Heaters",
    imageAlt: "Immersion Heaters",
    pdfUrl: pdfImmersion,
  },
];
