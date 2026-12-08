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

import pdfProsonic from "../../assets/pdf/Endress-Hauser_Proline_Prosonic_Flow_G_300_9G3B_EN.pdf";
import pdfPromass from "../../assets/pdf/CP01441DEN_0224_PC.pdf";
import pdfPromag from "../../assets/pdf/Endress-Hauser_Proline_Promag_P_300_5P3B_EN.pdf";
import pdfSTG700 from "../../assets/pdf/hon-ia-stg700-smartline-gauge-pressure-technical-specification-34-st-03-122.pdf";
import pdfSTG800 from "../../assets/pdf/hon-ia-stg800-smartline-gauge-pressure-technical-specification-34-st-03-83.pdf";
import pdfSTD700 from "../../assets/pdf/hon-ia-std700-smartline-differential-pressure-technical-specification-34-st-03-101.pdf";
import pdfSTD800 from "../../assets/pdf/hon-ia-std800-smartline-differential-pressure-technical-specification-34-st-03-82.pdf";
import pdfSTT3000 from "../../assets/pdf/pmt-hps-34-tt-03-07-stt3000.pdf";
import pdfSTT650 from "../../assets/pdf/STT650 SmartLine Temperature Transmitter Specifications.pdf";
import pdfSTT850 from "../../assets/pdf/stt850-smartline-temperature-transmitter-technical-specifications-34-tt-03-14.pdf";
import pdfSTT700 from "../../assets/pdf/stt700-smartline-temperature-transmitter-specification-34-tt-03-19.pdf";
import pdfSTT750 from "../../assets/pdf/stt750-smartline-temperature-transmitter-technical-specification-34-tt-03-16.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*
Display Category Name:
"Flow Meter & Transmitter"
*/

export const flowMeterTransmitterData: Product[] = [
  {
    id: "fm-1",
    imageUrl: imgProsonic,
    title: "Proline Prosonic Flow G 300/500",
    imageAlt: "Proline Prosonic Flow G 300/500",
    pdfUrl: pdfProsonic,
  },
  {
    id: "fm-2",
    imageUrl: imgPromass,
    title: "Proline Promass K 10",
    imageAlt: "Proline Promass K 10",
    pdfUrl: pdfPromass,
  },
  {
    id: "fm-3",
    imageUrl: imgPromag,
    title: "Proline Promag P 300 Electromagnetic Flowmeter",
    imageAlt: "Proline Promag P 300 Flowmeter",
    pdfUrl: pdfPromag,
  },
  {
    id: "fm-4",
    imageUrl: imgSTG700,
    title: "STG 700",
    imageAlt: "STG 700 Pressure Transmitter",
    pdfUrl: pdfSTG700,
  },
  {
    id: "fm-5",
    imageUrl: imgSTG800,
    title: "STG 800",
    imageAlt: "STG 800 Pressure Transmitter",
    pdfUrl: pdfSTG800,
  },
  {
    id: "fm-6",
    imageUrl: imgSTD700,
    title: "STD 700",
    imageAlt: "STD 700 Differential Pressure Transmitter",
    pdfUrl: pdfSTD700,
  },
  {
    id: "fm-7",
    imageUrl: imgSTD800,
    title: "STD 800",
    imageAlt: "STD 800 Differential Pressure Transmitter",
    pdfUrl: pdfSTD800,
  },
  {
    id: "fm-8",
    imageUrl: imgSTT3000,
    title: "STT 3000",
    imageAlt: "STT 3000 Temperature Transmitter",
    pdfUrl: pdfSTT3000,
  },
  {
    id: "fm-9",
    imageUrl: imgSTT650,
    title: "STT 650",
    imageAlt: "STT 650 Temperature Transmitter",
    pdfUrl: pdfSTT650,
  },
  {
    id: "fm-10",
    imageUrl: imgSTT850,
    title: "STT 850",
    imageAlt: "STT 850 Temperature Transmitter",
    pdfUrl: pdfSTT850,
  },
  {
    id: "fm-11",
    imageUrl: imgSTT700,
    title: "STT 700",
    imageAlt: "STT 700 Temperature Transmitter",
    pdfUrl: pdfSTT700,
  },
  {
    id: "fm-12",
    imageUrl: imgSTT750,
    title: "STT 750",
    imageAlt: "STT 750 Temperature Transmitter",
    pdfUrl: pdfSTT750,
  },
];
