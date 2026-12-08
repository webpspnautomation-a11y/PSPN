import { Link } from "react-router-dom";
import hero from "../../assets/hero.png";
const PspnAutomationSection = () => {
  return (
    <section className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 font-inter-tight">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl lg:text-5xl font-bold text-[#011045] mb-4 leading-tight">
            PSPN Automation: A MSME registered Organisation
          </h2>

          {/* Image for mobile & tablet */}
          <div className="lg:hidden my-6 flex justify-center">
            <img
              src={hero}
              alt="PSPN Automation"
              className="h-auto w-auto object-contain"
            />
          </div>

          <p className="text-[#011045]/46 text-sm md:text-base lg:text-lg leading-relaxed mb-6">
            We have an added advantage of the CRISIL verified Business Process.
            With Instrumentation & Electrical Process controls becoming
            intelligent and the coming of IoT, there are unprecedented
            possibilities in enhancing quality management to the benefit of
            Industrial consumers.
          </p>

          <div className="flex gap-4">
            <Link
              to="/about-us"
              className="px-6 py-2 bg-[#ed1c23] text-white rounded-md hover:bg-[#ed1c23]/78 transition cursor-pointer"
            >
              Know More
            </Link>
            <Link
              to="/contact-us"
              className="px-6 py-2 border border-black text-black rounded-md hover:bg-[#ed1c23] hover:text-white hover:border-blue-800 transition cursor-pointer"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE (Desktop only) */}
        <div className="hidden lg:flex w-full lg:w-1/2 flex-col items-center">
          <img
            src={hero}
            alt="PSPN Automation"
            className="h-auto w-auto object-contain"
          />
          {/* <span className="mt-3 text-sm italic text-gray-500">
            Art in minutes
          </span> */}
        </div>
      </div>
    </section>
  );
};

export default PspnAutomationSection;
