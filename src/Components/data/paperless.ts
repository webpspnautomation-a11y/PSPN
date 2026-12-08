import img6100E from "../../assets/6100e.webp";
import img6100A from "../../assets/6100a.webp";
import img6000XIO from "../../assets/6000xio.webp";
import imgNanodac from "../../assets/nanodac.webp";
import imgVersadac from "../../assets/versadac.webp";

import pdf6100E from "../../assets/pdf/6100E_Paperless_Graphic_Recorder_HA029593_4_Data Sheet_compressed.pdf";
import pdf6100A from "../../assets/pdf/6100A & 6180A_HA029073_Issue 10_Recorder_Data-sheet_compressed.pdf";
import pdf6000XIO from "../../assets/pdf/HA029323_6 6100XIO6180XIO Graphic Recorders Data Sheet.pdf";
import pdfNanodac from "../../assets/pdf/Nanodac_HA030686_11_Recorder_data-sheet_compressed.pdf";
import pdfVersadac from "../../assets/pdf/HA031658_5 versadac data sheet.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

export const paperless: Product[] = [
  {
    id: "rec-1",
    imageUrl: img6100E,
    title: "6100E",
    imageAlt: "6100E Recorder / Controller",
    pdfUrl: pdf6100E,
  },
  {
    id: "rec-2",
    imageUrl: img6100A,
    title: "6100A & 6180A",
    imageAlt: "6100A Recorder / Controller",
    pdfUrl: pdf6100A,
  },
  {
    id: "rec-4",
    imageUrl: img6000XIO,
    title: "6000XIO",
    imageAlt: "6000XIO I/O System",
    pdfUrl: pdf6000XIO,
  },
  {
    id: "rec-5",
    imageUrl: imgNanodac,
    title: "Nanodac",
    imageAlt: "Nanodac Recorder",
    pdfUrl: pdfNanodac,
  },
  {
    id: "rec-6",
    imageUrl: imgVersadac,
    title: "Versadac",
    imageAlt: "Versadac Recorder",
    pdfUrl: pdfVersadac,
  },
];
