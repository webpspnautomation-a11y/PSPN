import Marquee from "react-fast-marquee";
// import client2 from "../../assets/client2.png";
// import client3 from "../../assets/client3.png";
// import client4 from "../../assets/client4.jpg";
// import client5 from "../../assets/client5.png";
// import client6 from "../../assets/client6.png";
// import client7 from "../../assets/client7.jpg";
// import client8 from "../../assets/client8.jpg";
// import client9 from "../../assets/client9.jpg";
import client10 from "../../assets/client10.png";
// import aimil from "../../assets/aimil1.jpg";
// import mageba from "../../assets/mageba.svg";
// import neptune from "../../assets/neptune.png";
// import jk from "../../assets/jk.svg";
// import salico from "../../assets/salico.png";
import lalbaba from "../../assets/lalbaba.jpg";
// import ori from "../../assets/ori.png";
// import anmol from "../../assets/anmol.png";
// import everest from "../../assets/EVEREST ALUMINIUM.png";
// import simple from "../../assets/SIMPLETECH AUTOMATICS.jpg";
// import tega from "../../assets/TEGA INDUSTRIES.png";
// import orson from "../../assets/ORSON HOLDINGS.png";
// import tarson from "../../assets/tarson.png";
// import creative from "../../assets/CREATIVE POLYPAC.jpg";
// import Huhtamaki from "../../assets/Huhtamaki.svg";
// import dhunsari from "../../assets/dhunseri.jpg";
// import SHAKAMBHARI from "../../assets/SHAKAMBHARI ISPAT.png";
import ofb from "../../assets/Ofb.webp";
import cgcri from "../../assets/CGCRI.jpg";
import assam from "../../assets/assam.png";

const BrandMarquee = () => {
  const brands = [
    {
      name: "IOCL",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Indian_Oil_Logo.svg",
    },
    {
      name: "ONGC",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/ONGC_Logo.png",
    },
    {
      name: "OIL",
      logo: "https://www.oil-india.com/themes/oilindia/images/Newlogo.svg",
    },
    {
      name: "NTPC",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/fe/NTPC_Logo.svg",
    },
    {
      name: "Ordnance Factory Board",
      logo: ofb,
    },
    {
      name: "SAIL",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/SAIL_Logo.PNG",
    },
    {
      name: "NSPCL",
      logo: "https://upload.wikimedia.org/wikipedia/en/1/18/NSPCL_logo.jpg",
    },
    {
      name: "JSPL",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Jindal_logo_Revised.svg",
    },
    {
      name: "LINDE",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Linde_plc_logo.png",
    },
    {
      name: "ITC",
      logo: "https://upload.wikimedia.org/wikipedia/commons/f/ff/ITC_Limited_Logo.svg",
    },
    {
      name: "TATA STEEL",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Tata_Steel_Logo.svg",
    },
    {
      name: "Transtechnologies Thermal Pvt Ltd",
      logo: "https://static.wixstatic.com/media/d60b00_26afee8b218ae924c27ca1d2409d51b1.gif",
    },
    {
      name: "Wesman Engineering",
      logo: "https://www.wesman.com/wp-content/uploads/2026/01/WESMAN_LOGO20FOR_WEB-resized.webp",
    },
    {
      name: "Premium Transmission",
      logo: "https://www.premium-transmission.com/wp-content/uploads/2024/05/premium-transmission-1-1.webp",
    },
    // {
    //   name: "Guardian Plasticate Limited",
    //   logo: guardian,
    // },
    {
      name: "N F Forgings",
      logo: "https://nfforging.com/images/dark-logo.png",
    },

    {
      name: "Bharat Innovatech Pvt Ltd",
      logo: "https://bharatinnovatech.com/wp-content/uploads/2024/05/main_logo.png",
    },
    {
      name: "Century Extrusion Limited",
      logo: "https://www.centuryextrusions.com/assets/designer/themes/default/images/logo.png",
    },
    {
      name: "Central Glass and Ceramic Research Institute (CGCRI)",
      logo: cgcri,
    },
    {
      name: "LALBABA ENGINEERING",
      logo: lalbaba,
    },
    {
      name: "MSF",
      logo: client10,
    },
    {
      name: "ArcVac ForgeCast",
      logo: "https://www.arcvacforge.com/assets/images/logo.png",
    },
    {
      name: "Dharampal Premchand Ltd.",
      logo: "https://www.baba.in/img/logo.png",
    },
    {
      name: "Atmosphere Vacuum Process",
      logo: "https://www.avpindia.co.in/wp-content/uploads/2024/04/avp-logo-final.png",
    },
    {
      name: "Tata Hitachi Construction",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/Tata_Hitachi_Construction_Machinery_Company_Ltd..svg",
    },
    {
      name: "HR Steel Industries",
      logo: "https://static.ambitionbox.com/assets/v2/images/rs:fit:1280:960:false:false/aHR0cHM6Ly9tZWRpYS5uYXVrcmkuY29tL21lZGlhL2FiY29tcGxvZ28vaC1yLXN0ZWVsLWluZHVzdHJpZXMtb3JpZ2luYWwuanBn.png",
    },
    {
      name: "TLT Engineerings",
      logo: "data:image/jpeg;base64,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",
    },
    {
      name: "IIT, Guwahati",
      logo: "https://www.iitg.ac.in/core/img/iitglogo.jpg",
    },
    {
      name: "Loco Castings",
      logo: "data:image/png;base64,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",
    },
    {
      name: "Assam Roofings",
      logo: assam,
    },
    {
      name: "BCPL",
      logo: "https://bcplonline.co.in/Images/Logos/bcpl_logo.jpg",
    },
    {
      name: "BVFCL",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBLI6r9AG_M64YYxkgtEIIpnuOIBdSRDS6Ig&s",
    },
    {
      name: "Vesuvius India Limited",
      logo: "https://www.researchbytes.com/Postitsimage/V0093.jpg",
    },
    {
      name: "Himadri Speciality Chemical ",
      logo: "https://www.himadri.com/assets/imgs/logo/logo.svg",
    },

    {
      name: "Hindalco Industries Ltd",
      logo: "https://www.hindalco.com/Upload/Images/thumbnail/logo.webp",
    },
    {
      name: "Jindal (India) Limited",
      logo: "https://www.jindalindia.com/images/logo_home.png",
    },
    {
      name: "Machinotherm Engineers",
      logo: "https://www.machinotherm.com/images/machinotherm-logo.png",
    },
    {
      name: "Maco Corporation",
      logo: "https://www.macocorporation.com/maco/assest_front/images/logo.png",
    },
    {
      name: "Ferro Curves",
      logo: "https://ferrocurves.com/assets/img/navlogo.png",
    },
    // {
    //   name: "Super",
    //   logo: client6,
    // },
    // {
    //   name: "Manaksai",
    //   logo: client7,
    // },
    // {
    //   name: "Intas",
    //   logo: client8,
    // },
    // {
    //   name: "SS",
    //   logo: client9,
    // },
    // {
  ];

  return (
    <section className="w-full py-0 pb-4 sm:py-8 md:py-8 lg:py-8 bg-white font-inter-tight">
      {/* <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-16"> */}
      <div className="max-w-[1920px] mx-auto px-0 sm:px-0 lg:px-0">
        {/* <h2 className="text-[28px] md:text-[34px] lg:text-[39px] font-bold text-center text-[#011045] md:mb-4 tracking-tight">
          Our Trusted Partners
        </h2> */}

        <Marquee
          gradient={false}
          speed={120}
          pauseOnHover={true}
          className="overflow-hidden"
        >
          {brands.map((brand, index) => (
            <div
              key={index}
              className="mx-6 sm:mx-8 md:mx-8 lg:mx-8 py-4 flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-110 group"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className="h-20 sm:h-16 md:h-20 lg:h-28 w-auto object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default BrandMarquee;
