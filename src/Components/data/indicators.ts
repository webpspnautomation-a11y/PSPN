import img3200i from "../../assets/3200i.webp";
import img32ENG from "../../assets/32h8e.webp";

import pdf3200i from "../../assets/pdf/HA029043_7 3200i Indicators and Alarm Units Data Sheet.pdf";
import pdf32ENG from "../../assets/pdf/32ENG.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

export const indicators: Product[] = [
  {
    id: "ind-1",
    imageUrl: img3200i,
    title: "3200i",
    imageAlt: "3200i Indicator & Alarm Unit",
    pdfUrl: pdf3200i,
  },
  {
    id: "ind-2",
    imageUrl: img32ENG,
    title: "32ENG",
    imageAlt: "32ENG Indicator & Alarm Unit",
    pdfUrl: pdf32ENG,
  },
];
