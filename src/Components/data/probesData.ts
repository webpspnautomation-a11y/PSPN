import imgAirRefPanel from "../../assets/AirRef.webp";
import imgAP1Probe from "../../assets/ap1x-probe.jpg";

import pdfAirRefPanel from "../../assets/pdf/AirRef (Installation Guide (HA033552 Issue 2)_compressed.pdf";
import pdfAP1Probe from "../../assets/pdf/HA033483_2 AP1_carbon_probe_Data Sheet_compressed.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Probes"
*/

export const probesData: Product[] = [
  {
    id: "pr-1",
    imageUrl: imgAirRefPanel,
    title: "AirRef Panel",
    imageAlt: "AirRef Panel Probe System",
    pdfUrl: pdfAirRefPanel,
  },
  {
    id: "pr-2",
    imageUrl: imgAP1Probe,
    title: "AP1 In-Situ Carbon Probe",
    imageAlt: "AP1 In-Situ Carbon Probe",
    pdfUrl: pdfAP1Probe,
  },
];
