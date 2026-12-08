import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Star, Heart, Trophy } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const visionItems = [
  {
    text: "To stay at the forefront of technology & Process Solution in all our areas of endeavour.",
    icon: Lightbulb,
    gradient: "from-[#ed1c23] to-rose-600",
  },
  {
    text: "To focus on Customer feedback to improve our products and create more value for our customers.",
    icon: TrendingUp,
    gradient: "from-rose-500 to-[#ed1c23]",
  },
  {
    text: "To never compromise on quality for price, even at the risk of losing business.",
    icon: Star,
    gradient: "from-[#ed1c23] to-red-700",
  },
  {
    text: "To always put our customers and our partners above everything else.",
    icon: Heart,
    gradient: "from-red-600 to-[#ed1c23]",
  },
  {
    text: "To strive to become the best player in all our areas of business.",
    icon: Trophy,
    gradient: "from-[#ed1c23] to-rose-700",
  },
];

export const VisionMission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="relative flex items-center justify-center bg-slate-50 px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden font-inter-tight"
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-[0.2]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ed1c23] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-[1920px] mx-auto relative z-10 w-full">
        {/* Header Section - Centered with different style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
          }
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block"
          >
            <span className="inline-block px-6 py-2 bg-[#ed1c23]/10 rounded-full text-[#ed1c23] font-semibold text-sm uppercase tracking-wider mb-6">
              Our Purpose
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-4xl lg:text-5xl font-black mb-6"
          >
            <span className="text-slate-800">Vision &</span>{" "}
            <span className="text-[#ed1c23]">Mission</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-1/4 h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto rounded-full"
          ></motion.div>
        </motion.div>

        {/* Zigzag Layout for Vision Items */}
        <div className="space-y-8 md:space-y-12">
          {visionItems.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: isEven ? -100 : 100 }
                }
                transition={{
                  duration: 0.8,
                  delay: 0.6 + index * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className={`flex items-center gap-6 md:gap-8 ${
                  isEven ? "flex-row" : "flex-row-reverse"
                } max-w-5xl ${isEven ? "mr-auto" : "ml-auto"}`}
              >
                {/* Icon Section */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex-shrink-0"
                >
                  <div className="relative group">
                    {/* Glow effect */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-20 blur-xl rounded-3xl group-hover:opacity-40 transition-opacity duration-300`}
                    ></div>

                    {/* Icon container */}
                    <div
                      className={`relative bg-gradient-to-br ${item.gradient} p-6 md:p-8 rounded-3xl shadow-xl`}
                    >
                      <Icon
                        className="w-8 h-8 md:w-10 md:h-10 text-white"
                        strokeWidth={2.5}
                      />
                    </div>

                    {/* Number badge */}
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center border-4 border-slate-50">
                      <span className="text-[#ed1c23] font-black text-lg">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 group"
                >
                  <div className="relative bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-[#ed1c23]">
                    {/* Hover gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.03] rounded-2xl transition-opacity duration-300`}
                    ></div>

                    {/* Text content */}
                    <p className="text-slate-700 text-base md:text-lg leading-relaxed relative z-10 font-medium">
                      {item.text}
                    </p>

                    {/* Decorative corner element */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#ed1c23]/5 to-transparent rounded-bl-full"></div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA or tagline section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#ed1c23] to-rose-600 blur-2xl opacity-20 rounded-full"></div>
            <div className="relative bg-gradient-to-r from-[#ed1c23] to-rose-600 px-8 py-4 rounded-full">
              <p className="text-white font-bold text-lg md:text-xl tracking-wide">
                Committed to Excellence, Driven by Innovation
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
