import { motion, type Variants, type Easing } from "framer-motion";
import bgImage from "../../assets/hand.png";

const KnowUsBetterSection = () => {
  const easeOut: Easing = "easeOut";
  const smoothBezier: Easing = [0.22, 1, 0.36, 1];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easeOut,
      },
    },
  };

  const backgroundVariants: Variants = {
    hidden: {
      scale: 1.1,
      opacity: 0.8,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 2.5,
        ease: easeOut,
      },
    },
  };

  const textStaggerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const textItemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: smoothBezier,
      },
    },
  };

  const quoteVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: smoothBezier,
        delay: 1,
      },
    },
  };

  return (
    <motion.section
      className="w-full bg-[#fff] font-inter-tight overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="max-w-480 mx-auto p-4 md:p-6 lg:p-8">
        <div className="relative h-75 md:h-100 lg:h-125 rounded-lg md:rounded-xl overflow-hidden">
          {/* Background Image with parallax effect */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 20,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            <motion.img
              src={bgImage}
              alt="Know Us Better Background"
              className="absolute inset-0 w-full h-full object-cover"
              variants={backgroundVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            />
          </motion.div>

          {/* Optional subtle overlay for better text readability */}
          {/* <motion.div
            className="absolute inset-0 bg-linear-to-b from-black/5 via-transparent to-black/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          /> */}

          {/* Content with staggered text animations */}
          <div className="relative z-10 h-full flex flex-col items-start justify-center text-left px-4 md:px-6">
            <motion.div
              variants={textStaggerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Subtitle */}
              <motion.span
                variants={textItemVariants}
                className="text-[13px] md:text-[14px] lg:text-[15px] font-semibold text-white mb-2 md:mb-3"
              >
                About PSPN Automation
              </motion.span>

              {/* Main Title */}
              <motion.h2
                variants={textItemVariants}
                className="text-[32px] md:text-[48px] lg:text-[65px] font-normal text-[#fff] mb-2 md:mb-3 lg:mb-4 font-inter-tight leading-tight"
              >
                Know Us Better
              </motion.h2>

              {/* Quote - Appears last with special animation */}
              <motion.div
                variants={quoteVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative"
              >
                {/* Decorative quote marks */}
                {/* <motion.span
                  className="absolute -left-6 -top-4 text-[#ed1d24] text-3xl md:text-4xl lg:text-5xl opacity-50"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.5, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                >
                  "
                </motion.span> */}

                <p className="text-[15px] md:text-[17px] lg:text-[19px] text-[#fff] font-medium max-w-[320px] md:max-w-95 lg:max-w-120 mx-auto text-center leading-relaxed px-4">
                  "Don't judge each day by the harvest you reap but by the seeds
                  that you plant."
                </p>

                {/* <motion.span
                  className="absolute -right-6 -bottom-4 text-[#ed1d24] text-3xl md:text-4xl lg:text-5xl opacity-50"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.5, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.4 }}
                >
                  "
                </motion.span> */}
              </motion.div>
            </motion.div>

            {/* Subtle decorative element */}
            {/* <motion.div
              className="absolute bottom-8 w-16 h-1 bg-[#ed1d24] rounded-full hidden md:block"
              initial={{ width: 0 }}
              whileInView={{ width: "64px" }}
              transition={{ duration: 1, delay: 1.6, ease: "easeOut" }}
              viewport={{ once: true }}
            /> */}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default KnowUsBetterSection;
