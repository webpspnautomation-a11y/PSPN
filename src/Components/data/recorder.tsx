import nanodac from "../../assets/nanodac.webp";

import nanodacpdf from "../../assets/pdf/Nanodac_HA030686_11_Recorder_data-sheet_compressed.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

export const recorder: Product[] = [
  {
    id: "rec-1",
    imageUrl: nanodac,
    title: "Nanodac",
    imageAlt: "Nanodac Indicator & Alarm Unit",
    pdfUrl: nanodacpdf,
  },
];
