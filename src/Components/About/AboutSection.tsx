import { Player } from "@lottiefiles/react-lottie-player";
import aboutLottie from "../../assets/Teamwork Gears.json";
import { motion, type Variants, type Easing } from "framer-motion";

const AboutSection = () => {
  const easeOut: Easing = "easeOut";

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.section
      className="w-full bg-[#fff] pb-6 py-0 md:py-8 md:pb-0 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="max-w-480 mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-6">
          {/* LEFT : LOTTIE - Desktop: from left, Mobile: from bottom */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {
                opacity: 0,
                x: window.innerWidth < 1024 ? 0 : -100, // Mobile: no x movement
                y: window.innerWidth < 1024 ? 50 : 0, // Mobile: from bottom
                scale: 0.9,
              },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                transition: {
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1,
                },
              },
            }}
          >
            <Player
              autoplay
              loop
              src={aboutLottie}
              className="w-70 h-70 md:w-100 md:h-100 lg:w-125 lg:h-125"
            />
          </motion.div>

          {/* RIGHT : CONTENT - Desktop: from right, Mobile: from bottom */}
          <motion.div
            className="flex flex-col items-start lg:max-w-lg"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {
                opacity: 0,
                x: window.innerWidth < 1024 ? 0 : 100, // Mobile: no x movement
                y: window.innerWidth < 1024 ? 50 : 0, // Mobile: from bottom
                scale: 0.9,
              },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                transition: {
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.3,
                },
              },
            }}
          >
            <motion.h2
              className="text-[28px] md:text-[34px] lg:text-[39px] font-bold leading-tight mb-4 md:mb-5 lg:mb-6 text-[#141414] font-inter-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-[#011045]">About PSPN Automation:</span>
            </motion.h2>

            <motion.p
              className="text-sm md:text-base font-open-sans text-[#565656] leading-relaxed text-justify max-w-full lg:max-w-155 mb-6 md:mb-8 lg:mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              We are a{" "}
              <span className="font-bold text-[#011045]">13+ years old</span>{" "}
              Process Control and Automation Distributor, specializing in
              Factory Automation, design & manufacturing of controls systems &
              panels systems & field instruments/sensors-based Process
              Solutions. <br />
              We have long standing Partnership with{" "}
              <span className="font-bold text-[#011045]">
                Eurotherm & Watlow.
                <br />
              </span>{" "}
              We have been building our expertise over the years for Industries
              like{" "}
              <span className="font-bold text-[#011045]">
                Heat Treatment, Steel & Metal, Glass, Chemical, Food &
                Beverages, Power, Refineries and Oil & Gas.
              </span>{" "}
              We focus on sustaining our customers by providing accurate and
              cost-effective products with multiple features, Security &
              advanced technologies. <br />
              Our interactive Marketing, Engineering and Process Expert team
              supports the customers to get a maximum value on investments and
              understand process requirements and complexities, to design the
              solutions to handle such complexities through mathematical
              modelling. We have the technical knowledge and project management
              capabilities to create, plan, and implement feasible Control &
              Process Monitoring solutions for Industrial applications. <br />
              We are a{" "}
              <span className="font-bold text-[#011045]">
                MSME registered Organization
              </span>
              , who have an added advantage of{" "}
              <span className="font-bold text-[#011045]">
                CRISIL verified Business Process.
              </span>{" "}
              With Instrumentation & Electrical Process controls becoming
              intelligent and the coming of IoT, there are unprecedented
              possibilities in enhancing quality management to the benefit of
              Industrial consumers.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
