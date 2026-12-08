import imgEfit from "../../assets/EFit.webp";
import imgEswitch from "../../assets/eswitch.webp";
import imgDinAMite from "../../assets/dinamite.png";
import imgDinAMiteB from "../../assets/dinamiteB.png";

import pdfEfit from "../../assets/pdf/HA032125_3 EFit-Data Sheet.pdf";
import pdfEswitch from "../../assets/pdf/ESwitch_Power_Switch_Data_Sheet.pdf";
import pdfDinAMite from "../../assets/pdf/DIN-A-MITE B Specification Sheet.pdf";
import pdfDinAMiteB from "../../assets/pdf/DIN-A-MITE B Specification Sheet.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Solid State Relay & Power Switch"
*/

export const SolidStateRelayAndPowerSwitch: Product[] = [
  {
    id: "ssr-1",
    imageUrl: imgEfit,
    title: "Efit",
    imageAlt: "Efit Solid State Relay",
    pdfUrl: pdfEfit,
  },
  {
    id: "ssr-2",
    imageUrl: imgEswitch,
    title: "Eswitch",
    imageAlt: "Eswitch Power Switch",
    pdfUrl: pdfEswitch,
  },
  {
    id: "ssr-3",
    imageUrl: imgDinAMite,
    title: "DIN-A-MITE A",
    imageAlt: "DIN-A-MITE Solid State Relay",
    pdfUrl: pdfDinAMite,
  },
  {
    id: "ssr-4",
    imageUrl: imgDinAMiteB,
    title: "DIN-A-MITE B",
    imageAlt: "DIN-A-MITE B Solid State Relay",
    pdfUrl: pdfDinAMiteB,
  },
];
