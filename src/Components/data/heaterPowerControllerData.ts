import imgEpack from "../../assets/epack.webp";
import imgEpackLite from "../../assets/epackLite.webp";
import imgEPower from "../../assets/epower.webp";
import imgDinAMiteC from "../../assets/dinamiteC.png";
import imgDinAMiteD from "../../assets/dinamiteD.png";

import imgAspyreDT from "../../assets/aspyre.png";

import pdfEpack from "../../assets/pdf/EPack.pdf";
import pdfEpackLite from "../../assets/pdf/EPackLite.pdf";
import pdfEPower from "../../assets/pdf/EPower_(All Range) HA033671 Issue 1Data-sheet_compressed.pdf";
import pdfDinAMiteC from "../../assets/pdf/DIN-A-MITE C Specification Sheet.pdf";
import pdfDinAMiteD from "../../assets/pdf/DIN-A-MITE D Specificatin Sheet.pdf";

import pdfAspyreDT from "../../assets/pdf/Watlow_Aspyre_DT.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Heater Power Controller & Thyristor Controller"
*/

export const HeaterPowerControllerAndThyristorController: Product[] = [
  {
    id: "hpc-1",
    imageUrl: imgEpack,
    title: "Epack",
    imageAlt: "Epack Heater Power Controller",
    pdfUrl: pdfEpack,
  },
  {
    id: "hpc-2",
    imageUrl: imgEpackLite,
    title: "Epack Lite",
    imageAlt: "Epack Lite Thyristor Controller",
    pdfUrl: pdfEpackLite,
  },
  {
    id: "hpc-3",
    imageUrl: imgEPower,
    title: "EPower",
    imageAlt: "EPower Controller",
    pdfUrl: pdfEPower,
  },
  {
    id: "hpc-4",
    imageUrl: imgDinAMiteC,
    title: "DIN-A-MITE C",
    imageAlt: "DIN-A-MITE Power Controller",
    pdfUrl: pdfDinAMiteC,
  },
  {
    id: "hpc-5",
    imageUrl: imgDinAMiteD,
    title: "DIN-A-MITE D",
    imageAlt: "DIN-A-MITE Power Controller",
    pdfUrl: pdfDinAMiteD,
  },

  {
    id: "hpc-6",
    imageUrl: imgAspyreDT,
    title: "Aspyre DT",
    imageAlt: "Aspyre DT Controller",
    pdfUrl: pdfAspyreDT,
  },
];
