import imgITools from "../../assets/itools.webp";
import imgDataReviewer from "../../assets/Data-Reviewer-screen-for-product-page_new.webp";
// import imgCombinationPLC from "../../assets/Combination-PLC-Software.jpg";
import imgCodesys from "../../assets/codesys.webp";

import pdfITools from "../../assets/pdf/HA026177USA_7 iTools_Brochure.pdf";
import pdfDataReviewer from "../../assets/pdf/Eurotherm Data Reviewer Brochure HA033283_6.pdf";
// import pdfCombinationPLC from "../../assets/pdf/Combination-PLC-Software.pdf";
import pdfCodesys from "../../assets/pdf/HA032111USA_6 EPLC_brochure.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Softwares"
*/

export const softwareData: Product[] = [
  {
    id: "sw-1",
    imageUrl: imgITools,
    title: "iTools",
    imageAlt: "iTools Software",
    pdfUrl: pdfITools,
  },
  {
    id: "sw-2",
    imageUrl: imgDataReviewer,
    title: "Data Reviewer",
    imageAlt: "Data Reviewer Software",
    pdfUrl: pdfDataReviewer,
  },
  //   {
  //     id: "sw-3",
  //     imageUrl: imgCombinationPLC,
  //     title: "Combination PLC Software",
  //     imageAlt: "Combination PLC Software",
  //     pdfUrl: pdfCombinationPLC,
  //   },
  {
    id: "sw-4",
    imageUrl: imgCodesys,
    title: "Codesys",
    imageAlt: "Codesys Automation Software",
    pdfUrl: pdfCodesys,
  },
];
