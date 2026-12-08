import imgUltraSlimPak from "../../assets/UltraSlimPak.webp";
import imgUltraSlimPakII from "../../assets/SlimPakII.webp";

import pdfUltraSlimPak from "../../assets/pdf/UltraSlimPak-G108-721-0648-00-I.pdf";
import pdfUltraSlimPakII from "../../assets/pdf/UltraSlim2.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"I/O Signal Conditioning"
*/

export const iOSignalConditioning: Product[] = [
  {
    id: "io-1",
    imageUrl: imgUltraSlimPak,
    title: "Ultra Slim Pak",
    imageAlt: "Ultra Slim Pak Signal Conditioner",
    pdfUrl: pdfUltraSlimPak,
  },
  {
    id: "io-2",
    imageUrl: imgUltraSlimPakII,
    title: "Ultra Slim Pak II",
    imageAlt: "Ultra Slim Pak II Signal Conditioner",
    pdfUrl: pdfUltraSlimPakII,
  },
];
