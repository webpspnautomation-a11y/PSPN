import { motion, easeInOut, easeOut } from "framer-motion";
import business from "../../assets/brand-design.png";
import innovative from "../../assets/creative-think.png";
import growth from "../../assets/revenue.png";
import time from "../../assets/time.png";

const cards = [
  {
    title: "Business\nAnalytics",
    icon: business,
  },
  {
    title: "Innovative\nIdeas",
    icon: innovative,
  },
  {
    title: "Growth\nAssessment",
    icon: growth,
  },
  {
    title: "Time\nManagement",
    icon: time,
  },
];

const CreativeIdeasSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easeInOut,
      },
    },
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: easeInOut,
      },
    },
  };

  const underlineVariants = {
    hidden: {
      width: 0,
      opacity: 0,
    },
    visible: {
      width: "25%",
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easeOut, // use imported easeOut
        delay: 0.3,
      },
    },
  };

  // Card animation variants with different starting positions
  const cardVariants = (index: number) => ({
    hidden: {
      opacity: 0,
      x: index % 2 === 0 ? -100 : 100, // Alternate left/right for desktop
      y: 80, // All cards start from bottom
      rotate: index % 2 === 0 ? -10 : 10, // Slight rotation for 3D effect
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: easeInOut,
        delay: 0.2 + index * 0.15, // Staggered delay
      },
    },
  });

  // Mobile-specific card variants
  const mobileCardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },
    visible: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: easeInOut,
        delay: 0.2 + custom * 0.2,
      },
    }),
  };

  // Content animation for cards
  const cardContentVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easeInOut,
        delay: 0.4,
      },
    },
  };

  return (
    <motion.section
      className="w-full bg-[#ed1c23]/20 font-inter-tight overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="max-w-[1920px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* HEADING */}
        <motion.div
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headingVariants}
        >
          <motion.h2
            className="text-[24px] sm:text-[28px] lg:text-[32px] leading-relaxed text-[#141414] max-w-[90%] sm:max-w-[550px] lg:max-w-[650px] mx-auto font-inter-tight px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our creative minds generate rich ideas that are innovative, unique
            and constructive.
          </motion.h2>

          {/* Underline with animation */}
          <motion.div
            className="h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto mt-2"
            variants={underlineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          />
        </motion.div>

        {/* CARDS - Desktop with staggered left/right animation */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-10">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="
                relative overflow-hidden
                border border-[#efefef]
                bg-white
                h-[280px]
                flex flex-col items-center justify-center
                text-center
                group cursor-pointer
                rounded-lg
              "
              variants={cardVariants(index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -15,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
            >
              {/* LIQUID FILL */}
              <span
                className="
                  absolute inset-x-0 bottom-0
                  h-0
                  bg-gradient-to-b from-[#ed1c23] to-[#ed1c23]/50
                  transition-all duration-700 ease-out
                  group-hover:h-full
                "
              />

              {/* Subtle shadow on hover */}
              <div className="absolute inset-0 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />

              {/* CONTENT */}
              <motion.div
                className="relative z-10 flex flex-col items-center gap-6 px-6"
                variants={cardContentVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* ICON */}
                <motion.img
                  src={card.icon}
                  alt={card.title}
                  className="
                    w-12 h-12
                    transition-all duration-500
                    group-hover:rotate-12 group-hover:scale-110
                    group-hover:invert group-hover:brightness-0
                  "
                  whileHover={{
                    rotate: 360,
                    transition: { duration: 0.8, ease: "easeInOut" },
                  }}
                />

                {/* TITLE */}
                <motion.h3
                  className="
                    whitespace-pre-line
                    text-[19px]
                    font-bold
                    text-[#383838]
                    transition-colors duration-500
                    group-hover:text-white
                    font-inter-tight
                  "
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                >
                  {card.title}
                </motion.h3>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CARDS - Mobile & Tablet (grid-cols-2 on sm, grid-cols-1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-6 sm:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="
                relative overflow-hidden
                border border-[#efefef]
                bg-white
                h-[240px] sm:h-[260px]
                flex flex-col items-center justify-center
                text-center
                group cursor-pointer
                rounded-lg
              "
              custom={index}
              variants={mobileCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              {/* LIQUID FILL */}
              <span
                className="
                  absolute inset-x-0 bottom-0
                  h-0
                  bg-gradient-to-b from-[#001045] to-[#c1151a]
                  transition-all duration-700 ease-out
                  group-hover:h-full
                "
              />

              {/* CONTENT */}
              <motion.div
                className="relative z-10 flex flex-col items-center gap-4 sm:gap-5 px-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {/* ICON */}
                <motion.img
                  src={card.icon}
                  alt={card.title}
                  className="
                    w-10 h-10 sm:w-11 sm:h-11
                    transition-all duration-500
                    group-hover:rotate-12 group-hover:scale-110
                    group-hover:invert group-hover:brightness-0
                  "
                  whileHover={{
                    rotate: 360,
                    transition: { duration: 0.8, ease: "easeInOut" },
                  }}
                />

                {/* TITLE */}
                <motion.h3
                  className="
                    whitespace-pre-line
                    text-[17px] sm:text-[18px]
                    font-bold
                    text-[#383838]
                    transition-colors duration-500
                    group-hover:text-white
                    font-inter-tight
                  "
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3 },
                  }}
                >
                  {card.title}
                </motion.h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default CreativeIdeasSection;
