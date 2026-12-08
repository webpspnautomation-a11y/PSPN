import series2704 from "../../assets/2704.png";
import series2604 from "../../assets/2604.webp";
import series3500 from "../../assets/3500.webp";
import epc3000 from "../../assets/epc3000.webp";
import mini8 from "../../assets/mini8.webp";
import f4t from "../../assets/f4t.png";

import series2704pdf from "../../assets/pdf/HA026916_11 2704 Advanced Process Controller Data sheet_compressed.pdf";
import series2604pdf from "../../assets/pdf/HA026669_12 2604_Datasheet_compressed.pdf";
import series3500pdf from "../../assets/pdf/3500_HA029045_12_Controller_Data-Sheet_compressed.pdf";
import epc3000pdf from "../../assets/pdf/EPC3000 Controller Data Sheet_HA032952 Issue 11_compressed.pdf";
import mini8pdf from "../../assets/pdf/Mini8 (V5+) Loop Controller DataSheet (HA033720 Issue 1).pdf";
import f4tpdf from "../../assets/pdf/F4T Specification Sheet.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

export const multiLoop: Product[] = [
  {
    id: "multi-1",
    imageUrl: series2704,
    title: "2704",
    imageAlt: "2704",
    pdfUrl: series2704pdf,
  },
  {
    id: "multi-2",
    imageUrl: series2604,
    title: "2604",
    imageAlt: "2604",
    pdfUrl: series2604pdf,
  },
  {
    id: "multi-3",
    imageUrl: series3500,
    title: "3500",
    imageAlt: "3500",
    pdfUrl: series3500pdf,
  },
  {
    id: "multi-4",
    imageUrl: epc3000,
    title: "EPC3000",
    imageAlt: "EPC3000",
    pdfUrl: epc3000pdf,
  },
  {
    id: "multi-5",
    imageUrl: mini8,
    title: "Mini8",
    imageAlt: "Mini8",
    pdfUrl: mini8pdf,
  },
  {
    id: "multi-6",
    imageUrl: f4t,
    title: "F4T",
    imageAlt: "F4T",
    pdfUrl: f4tpdf,
  },
];
