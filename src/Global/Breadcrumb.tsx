import { motion, easeOut } from "framer-motion";
import productBg from "../assets/productBg.png";

interface BreadcrumbProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
  textAlign?: "center" | "left" | "right";
}

const Breadcrumb = ({
  title,
  subtitle,
  bgImage = productBg,
  textAlign = "center",
}: BreadcrumbProps) => {
  const alignmentClasses = {
    center: "text-center justify-center",
    left: "text-left justify-start",
    right: "text-right justify-end ",
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: easeOut,
      },
    },
  };

  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOut,
        delay: 0.2,
      },
    },
  };

  const subtitleVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
        delay: 0.4,
      },
    },
  };

  const backgroundVariants = {
    hidden: {
      scale: 1.1,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.div
      className="w-full max-w-[1920px] mx-auto py-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.div
        className="w-full rounded-2xl h-[180px] md:h-[220px] lg:h-[260px] xl:h-[300px] text-white transition-all duration-700 ease-in-out bg-cover bg-center bg-no-repeat flex items-center overflow-hidden relative"
        style={{ backgroundImage: `url(${bgImage})` }}
        variants={backgroundVariants}
      >
        {/* Optional overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-black/20"></div>

        <div
          className={`w-full px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 flex flex-col ${alignmentClasses[textAlign]}`}
        >
          <motion.h1
            variants={titleVariants}
            className="text-4xl sm:text-5xl md:text-[55px] lg:text-[65px] font-normal font-inter-tight leading-tight sm:leading-snug"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              variants={subtitleVariants}
              className="text-xs sm:text-sm md:text-[15px] font-inter-tight mt-1 sm:mt-2 uppercase tracking-wide"
              // style={
              //   textAlign !== "center" ? { marginLeft: 0, marginRight: 0 } : {}
              // }
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* Subtle decorative elements */}
        {textAlign === "left" && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
            className="absolute left-12 bottom-8 h-[3px] bg-gradient-to-r from-white to-transparent hidden lg:block"
          />
        )}

        {textAlign === "right" && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
            className="absolute right-12 bottom-8 h-[3px] bg-gradient-to-l from-white to-transparent hidden lg:block"
          />
        )}

        {textAlign === "center" && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-[3px] bg-white hidden lg:block"
          />
        )}
      </motion.div>
    </motion.div>
  );
};

export default Breadcrumb;
