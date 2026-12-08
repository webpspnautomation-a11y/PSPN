import { motion, cubicBezier } from "framer-motion";

const CareerFormSection = () => {
  // Animation variants
  const customEase = cubicBezier(0.22, 1, 0.36, 1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        when: "beforeChildren",
        staggerChildren: 0.15,
      },
    },
  };

  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: customEase,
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
        duration: 1,
        delay: 0.3,
      },
    },
  };

  const formItemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: customEase,
      },
    },
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: customEase,
        delay: 0.8,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(237, 29, 36, 0.4)",
      transition: {
        duration: 0.3,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  // Stagger animation for form items with different delays
  const getFormItemDelay = (index: number) => {
    const baseDelay = 0.4;
    const staggerDelay = 0.1;
    return baseDelay + index * staggerDelay;
  };

  const formFields = [
    { type: "text", placeholder: "First Name", delay: 0 },
    { type: "text", placeholder: "Last Name", delay: 1 },
    { type: "email", placeholder: "Email", delay: 2 },
    { type: "tel", placeholder: "Phone", delay: 3 },
    { type: "text", placeholder: "Number of Experience", delay: 4 },
    { type: "file", placeholder: "", delay: 5 },
  ];

  return (
    <motion.section
      className="w-full bg-transparent relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-red-50 to-transparent rounded-full opacity-50 -translate-x-32 -translate-y-32"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-red-50 to-transparent rounded-full opacity-50 translate-x-24 translate-y-24"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADING with enhanced animation */}
        <motion.div
          className="text-center mb-10 sm:mb-12 lg:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-[24px] sm:text-[28px] lg:text-[34px] font-light text-[#141414] font-inter-tight px-4"
            variants={titleVariants}
          >
            Send us your Curriculum vitae here
          </motion.h2>
          <motion.div
            className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto mt-2"
            variants={underlineVariants}
          />
        </motion.div>

        {/* FORM with staggered animations */}
        <motion.form
          className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 lg:gap-x-10 gap-y-4 sm:gap-y-5 lg:gap-y-6 font-open-sans"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Form Fields with staggered animations */}
          {formFields.map((field, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={formItemVariants}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: getFormItemDelay(index),
              }}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
              className="relative"
            >
              {/* Floating label effect on focus */}
              <motion.div
                className="absolute inset-0 border-2 border-transparent rounded pointer-events-none"
                animate={{
                  borderColor: ["transparent", "transparent"],
                  boxShadow: ["none", "none"],
                }}
                whileFocus={{
                  borderColor: "#ed1d24",
                  boxShadow: "0 0 0 3px rgba(237, 29, 36, 0.1)",
                  transition: { duration: 0.3 },
                }}
              />

              {field.type === "file" ? (
                <motion.input
                  type="file"
                  className="w-full border border-gray-300 px-3 sm:px-3.5 lg:px-4 py-2.5 sm:py-2.5 lg:py-3 text-sm file:mr-3 sm:file:mr-3.5 lg:file:mr-4 file:px-2 sm:file:px-2.5 lg:file:px-3 file:py-1 file:border file:border-gray-400 file:bg-white file:text-sm file:cursor-pointer outline-none focus:border-gray-500"
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.2 },
                  }}
                />
              ) : (
                <motion.input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-full border border-gray-300 px-3 sm:px-3.5 lg:px-4 py-2.5 sm:py-2.5 lg:py-3 text-sm outline-none focus:border-gray-500"
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.2 },
                  }}
                />
              )}
            </motion.div>
          ))}

          {/* Comments Textarea with enhanced animation */}
          <motion.div
            className="md:col-span-2"
            custom={6}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={formItemVariants}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: getFormItemDelay(6),
            }}
            whileHover={{
              y: -5,
              transition: { duration: 0.3 },
            }}
          >
            <motion.textarea
              placeholder="Comments"
              rows={5}
              className="w-full border border-gray-300 px-3 sm:px-3.5 lg:px-4 py-2.5 sm:py-2.5 lg:py-3 text-sm outline-none resize-none focus:border-gray-500"
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              whileFocus={{
                scale: 1.02,
                borderColor: "#ed1d24",
                boxShadow: "0 0 0 3px rgba(237, 29, 36, 0.1)",
                transition: { duration: 0.3 },
              }}
            />
          </motion.div>

          {/* BUTTON with enhanced animation */}
          <motion.div
            className="md:col-span-2 flex justify-center mt-1 sm:mt-1.5 lg:mt-2 font-inter-tight"
            variants={buttonVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.button
              type="submit"
              className="relative overflow-hidden bg-gradient-to-r from-[#ed1d24] to-[#ff3d3d] hover:from-[#ff3d3d] hover:to-[#ed1d24] cursor-pointer text-white px-8 sm:px-9 lg:px-10 py-2.5 sm:py-2.5 lg:py-3 rounded-md text-[15px] sm:text-[15px] lg:text-base font-semibold transition-all w-full sm:w-auto group"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {/* Shimmer effect */}
              <motion.span
                className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />

              <span className="relative z-10 flex items-center justify-center gap-2">
                Send Message
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </motion.svg>
              </span>
            </motion.button>
          </motion.div>
        </motion.form>

        {/* Decorative elements */}
        {/* <motion.div
          className="flex justify-center mt-8 sm:mt-10 lg:mt-12 gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          {[1, 2, 3, 4, 5].map((dot) => (
            <motion.div
              key={dot}
              className="w-1.5 h-1.5 bg-[#ed1d24] rounded-full"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{
                duration: 0.4,
                delay: 1.5 + dot * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: dot * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div> */}
      </div>
    </motion.section>
  );
};

export default CareerFormSection;
