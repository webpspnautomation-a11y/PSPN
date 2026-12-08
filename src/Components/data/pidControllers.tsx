import series3200 from "../../assets/3200.jpg";
import piccolo from "../../assets/piccolo.webp";
import pmPlus from "../../assets/PMPLUS.png";
import pmLegacy from "../../assets/PMLEGACY.png";

import series3200pdf from "../../assets/pdf/3200_HA028600USA_14_Controller_Data-sheet_compressed.pdf";
import piccolopdf from "../../assets/pdf/HA031232USA_5 Piccolo Datasheet.pdf";
import pmPluspdf from "../../assets/pdf/WIN-PMPLUS_rev 4_0125.pdf";
import pmLegacypdf from "../../assets/pdf/win-leg-1121.pdf";
export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

export const pidControllers: Product[] = [
  {
    id: "pid-1",
    imageUrl: series3200,
    title: "3200",
    imageAlt: "3200",
    pdfUrl: series3200pdf,
  },
  {
    id: "pid-2",
    imageUrl: piccolo,
    title: "Piccolo",
    imageAlt: "Piccolo",
    pdfUrl: piccolopdf,
  },
  {
    id: "pid-3",
    imageUrl: pmPlus,
    title: "PM PLUS",
    imageAlt: "PM PLUS",
    pdfUrl: pmPluspdf,
  },
  {
    id: "pid-4",
    imageUrl: pmLegacy,
    title: "PM LEGACY",
    imageAlt: "PM LEGACY",
    pdfUrl: pmLegacypdf,
  },
];
