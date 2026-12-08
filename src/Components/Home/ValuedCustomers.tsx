import { motion, useInView, easeInOut } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Briefcase, Trophy } from "lucide-react";
import BrandMarquee from "./BrandMarquee";

// Counter animation hook
const useCounter = (end: number, duration = 2000, isInView: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return;
    }

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, isInView]);

  return count;
};

const ValuedCustomers = () => {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  const clientsCount = useCounter(45, 2500, statsInView);
  const successCount = useCounter(100, 2500, statsInView);
  const experienceCount = useCounter(13, 2500, statsInView);

  const headingVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeInOut,
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-white px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-12 lg:py-16 font-inter-tight"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#ed1c23] opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black opacity-5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-[1920px] mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={headingVariants}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <h2 className="font-bold text-4xl md:text-5xl text-black tracking-tight">
              Our Valued{" "}
              <span className="bg-gradient-to-r from-[#ed1c23] to-black bg-clip-text text-transparent">
                Customers
              </span>
            </h2>
          </div>
          <div className="w-1/4 h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto mb-6"></div>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We are a{" "}
            <span className="font-semibold text-[#ed1c23]">
              registered vendor
            </span>{" "}
            with prestigious organizations across industries
          </p>
        </motion.div>

        <BrandMarquee />

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
          }
          transition={{ delay: 1, duration: 0.8 }}
          className="max-w-5xl mx-auto mt-8"
        >
          <div className="relative bg-gradient-to-br from-[#ed1c23] to-black p-[2px] rounded-3xl overflow-hidden">
            {/* Inner content */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
                {/* Icon Section */}
                <div className="flex-shrink-0 flex gap-3 sm:gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ed1c23] to-black opacity-20 rounded-2xl blur"></div>
                    <div className="relative bg-gradient-to-br from-[#ed1c23] to-black p-3 sm:p-4 rounded-2xl">
                      <Briefcase
                        className="h-6 w-6 sm:h-8 sm:w-8 text-white"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ed1c23] to-black opacity-20 rounded-2xl blur"></div>
                    <div className="relative bg-gradient-to-br from-[#ed1c23] to-black p-3 sm:p-4 rounded-2xl">
                      <Trophy
                        className="h-6 w-6 sm:h-8 sm:w-8 text-white"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex-1 text-left">
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                    We have executed several Projects{" "}
                    <span className="font-bold text-[#ed1c23]">
                      with above mentioned Organization and successfully
                    </span>{" "}
                    implemented various challenging Process Control &amp;
                    Automation Solution.
                  </p>
                </div>
              </div>

              {/* Stats with counter animation */}
              <div
                ref={statsRef}
                className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200"
              >
                <div className="text-center">
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#ed1c23] to-black bg-clip-text text-transparent">
                    {clientsCount}+
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">
                    Major Clients
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#ed1c23] to-black bg-clip-text text-transparent">
                    {successCount}%
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">
                    Success Rate
                  </p>
                </div>
                <div className="text-center">
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#ed1c23] to-black bg-clip-text text-transparent">
                    {experienceCount}+
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">
                    Years Experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ValuedCustomers;
