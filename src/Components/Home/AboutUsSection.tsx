import { ArrowRight } from "lucide-react";
import about from "../../assets/about.png";
import { Link } from "react-router-dom";
const AboutUsSection = () => {
  return (
    <section className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-8 md:pb-12 font-inter-tight">
      <div className="flex flex-col lg:flex-row lg:gap-2">
        {/* LEFT IMAGE (Desktop first, mobile reordered below) */}
        <div className="order-3 lg:order-1 w-full lg:w-1/2 flex justify-center hidden md:block">
          <img
            src={about}
            alt="About PSPN Automation"
            className="h-auto w-auto object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="order-1 lg:order-2 w-full lg:w-1/2 flex flex-col items-start justify-center">
          {/* Heading */}
          <span className="text-sm md:text-lg font-semibold tracking-widest text-[#011045]/46 uppercase mb-2">
            A Bit
          </span>

          <h2 className="text-2xl lg:text-5xl font-bold text-[#10111A] mb-0 md:mb-0 lg:mb-4">
            ABOUT US
          </h2>

          {/* Image for mobile & tablet */}
          <div className="order-2 lg:hidden w-full my-6 flex justify-center">
            <img
              src={about}
              alt="About PSPN Automation"
              className="h-auto w-auto object-contain"
            />
          </div>

          {/* Paragraph */}
          <p className="order-3 text-black text-sm md:text-base lg:text-xl leading-relaxed mb-6">
            We are a{" "}
            <span className="font-semibold">
              13+ years experienced Process Control and Automation distributor
              specializing in Factory Automation, control system design, panel
              manufacturing, and field instrumentation-based process solutions.
            </span>{" "}
            As trusted partners of Eurotherm and Watlow, we serve industries
            including Heat Treatment, Steel, Glass, Chemicals, Food & Beverages,
            Power, Refineries, and Oil & Gas.
            <br />
            Being an{" "}
            <span className="font-semibold">
              MSME-registered and CRISIL-verified organization,
            </span>{" "}
            we deliver reliable, cost-effective, and technologically advanced
            solutions. With intelligent instrumentation and IoT, we help
            industries enhance efficiency, quality, and process control.
          </p>

          {/* Button */}
          <Link
            to="/about-us"
            className="
              order-4 relative inline-flex items-center
             pl-4 pr-8 lg:pr-16 py-3 lg:py-4
    text-white font-semibold tracking-widest
    bg-gradient-to-r from-[#ed1c23] to-[#710508]
    shadow-lg
    clip-right-diagonal
    hover:brightness-160 transition-all duration-200 text-sm md:text-lg cursor-pointer
            "
          >
            EXPLORE MORE <ArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
