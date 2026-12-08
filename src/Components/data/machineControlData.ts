import imgEycon from "../../assets/Eycon_10_20.webp";
import imgT2550 from "../../assets/T2550.webp";
import imgT2750 from "../../assets/T2750.webp";
import imgEPLC400 from "../../assets/E-PLC400.webp";

import pdfEycon from "../../assets/pdf/HA031111_3 Eycon Brochure.pdf";
import pdfT2550 from "../../assets/pdf/HA031113_3 T2550_PAC_data sheet.pdf";
import pdfT2750 from "../../assets/pdf/HA031114USA_10 T2750_PAC_data_sheet.pdf";
import pdfEPLC400 from "../../assets/pdf/HA032073USA_10 E+PLC400 Data Sheet.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Machine Control & Process Automation"
*/

export const MachineControlAndProcessAutomation: Product[] = [
  {
    id: "mcp-1",
    imageUrl: imgEycon,
    title: "Eycon 10/20 Visual Supervisor",
    imageAlt: "Eycon 10/20 Visual Supervisor",
    pdfUrl: pdfEycon,
  },
  {
    id: "mcp-2",
    imageUrl: imgT2550,
    title: "T2550",
    imageAlt: "T2550 Machine Controller",
    pdfUrl: pdfT2550,
  },
  {
    id: "mcp-3",
    imageUrl: imgT2750,
    title: "T2750",
    imageAlt: "T2750 Machine Controller",
    pdfUrl: pdfT2750,
  },
  {
    id: "mcp-4",
    imageUrl: imgEPLC400,
    title: "E+PLC 400",
    imageAlt: "E+PLC 400 Automation Controller",
    pdfUrl: pdfEPLC400,
  },
];
