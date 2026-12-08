import imgRTD from "../../assets/rtd2_480.webp";
import imgThermocouple from "../../assets/general_tc_480.png";

import pdfRTD from "../../assets/pdf/RTD_0124.pdf";
import pdfThermocouple from "../../assets/pdf/Thermocouples 0724_2.pdf";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

/*  
Display Category Name:
"Sensors"
*/

export const sensorsData: Product[] = [
  {
    id: "sen-1",
    imageUrl: imgRTD,
    title: "RTDs (Resistance Temperature Detectors)",
    imageAlt: "RTD Temperature Sensor",
    pdfUrl: pdfRTD,
  },
  {
    id: "sen-2",
    imageUrl: imgThermocouple,
    title: "Thermocouples",
    imageAlt: "Thermocouple Sensor",
    pdfUrl: pdfThermocouple,
  },
];
