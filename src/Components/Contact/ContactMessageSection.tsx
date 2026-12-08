import { useState } from "react";
import {
  motion,
  AnimatePresence,
  easeInOut,
  easeOut,
  easeIn,
} from "framer-motion";

const ContactMessageSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    comments: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(
    null,
  );
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState("");

  const handleInputChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
  };

  const handlePhoneClick = () => {
    setShowPhoneModal(true);
  };

  const handlePhoneSelect = (number: string) => {
    if (isMobile()) {
      window.location.href = `tel:${number}`;
    } else {
      navigator.clipboard.writeText(number);
      setCopiedNumber(number);
      setTimeout(() => setCopiedNumber(""), 2000);
    }
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:pspnautomation@gmail.com";
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const formDataToSend = new FormData();

      // Add Web3Forms access key
      formDataToSend.append(
        "access_key",
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      );

      // Add subject line
      formDataToSend.append(
        "subject",
        formData.subject || "New Contact Message",
      );

      // Add from_name
      formDataToSend.append(
        "from_name",
        `${formData.firstName} ${formData.lastName}`,
      );

      // Add form fields
      formDataToSend.append(
        "name",
        `${formData.firstName} ${formData.lastName}`,
      );
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("company", formData.company);
      formDataToSend.append("message", formData.comments);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          company: "",
          subject: "",
          comments: "",
        });
      } else {
        console.error("Web3Forms error:", data);
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.15,
        delayChildren: 0,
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
        duration: 1,
        ease: easeOut,
        delay: 0.3,
      },
    },
  };

  const formContainerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: easeInOut,
        delay: 0.4,
      },
    },
  };

  const formItemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: easeInOut,
        delay: 0.5 + custom * 0.07,
      },
    }),
    hover: {
      y: -5,
      scale: 1.02,
      transition: { duration: 0.3 },
    },
  };

  const infoSectionVariants = {
    hidden: {
      opacity: 0,
      x: 100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.2,
        ease: easeInOut,
        delay: 0.6,
      },
    },
  };

  const infoItemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOut,
        delay: 0.8 + custom * 0.1,
      },
    }),
    hover: {
      x: 10,
      transition: { duration: 0.3 },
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
        ease: easeInOut,
        delay: 1.2,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(237, 29, 36, 0.4)",
      transition: {
        duration: 0.3,
        ease: easeOut,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: easeOut,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
        ease: easeIn,
      },
    },
  };

  const modalContentVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: easeOut,
        delay: 0.1,
      },
    },
  };

  const formFields = [
    { name: "firstName", placeholder: "First Name", type: "text", colSpan: 1 },
    { name: "lastName", placeholder: "Last Name", type: "text", colSpan: 1 },
    { name: "email", placeholder: "Email", type: "email", colSpan: 1 },
    { name: "phone", placeholder: "Phone", type: "tel", colSpan: 1 },
    { name: "company", placeholder: "Company", type: "text", colSpan: 1 },
    { name: "subject", placeholder: "Subject", type: "text", colSpan: 1 },
  ];

  return (
    <>
      {/* ================= CONTACT SECTION ================= */}
      <motion.section
        className="w-full bg-transparent relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {/* Background decorative elements */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50 to-transparent rounded-full opacity-50 translate-x-32 -translate-y-32"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.5, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-red-50 to-transparent rounded-full opacity-50 -translate-x-24 translate-y-24"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.5, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HEADING */}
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
              Leave us a message here
            </motion.h2>
            <motion.div
              className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto mt-2"
              variants={underlineVariants}
            />
          </motion.div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-stretch pb-6">
            {/* LEFT : FORM CARD */}
            <motion.div
              style={{
                padding: "20px 18px",
                boxShadow: "0 10px 27px rgba(0,0,0,0.1)",
              }}
              className="bg-white sm:p-[25px] lg:p-[30px_25px] shadow-[0_10px_27px_rgba(0,0,0,0.1)]"
              variants={formContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* STATUS MESSAGES */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-4 sm:mb-5 lg:mb-6 p-3 sm:p-3.5 lg:p-4 bg-green-50 border border-green-200 rounded-md text-green-800 text-center text-sm"
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}
                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-4 sm:mb-5 lg:mb-6 p-3 sm:p-3.5 lg:p-4 bg-red-50 border border-red-200 rounded-md text-red-800 text-center text-sm"
                  >
                    Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-7 lg:gap-x-8 gap-y-4 sm:gap-y-5 lg:gap-y-6 font-open-sans">
                {formFields.map((field, index) => (
                  <motion.div
                    key={field.name}
                    custom={index}
                    variants={formItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover="hover"
                    className={`${field.colSpan === 2 ? "md:col-span-2" : ""}`}
                  >
                    <motion.div
                      className="relative"
                      whileFocus={{
                        borderColor: "#002b4f",
                        boxShadow: "0 0 0 3px rgba(0, 43, 79, 0.1)",
                        transition: { duration: 0.3 },
                      }}
                    >
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleInputChange}
                        required={
                          field.name !== "company" && field.name !== "subject"
                        }
                        className="w-full border border-gray-300 px-3 sm:px-3.5 lg:px-4 py-2.5 sm:py-2.5 lg:py-3 text-sm outline-none focus:border-gray-500"
                      />
                    </motion.div>
                  </motion.div>
                ))}

                {/* Comments Textarea */}
                <motion.div
                  custom={6}
                  variants={formItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover="hover"
                  className="md:col-span-2"
                >
                  <motion.textarea
                    name="comments"
                    placeholder="Comments"
                    rows={5}
                    value={formData.comments}
                    onChange={handleInputChange}
                    required
                    className="w-full border border-gray-300 px-3 sm:px-3.5 lg:px-4 py-2.5 sm:py-2.5 lg:py-3 text-sm outline-none resize-none focus:border-gray-500"
                    whileFocus={{
                      scale: 1.02,
                      borderColor: "#002b4f",
                      boxShadow: "0 0 0 3px rgba(0, 43, 79, 0.1)",
                      transition: { duration: 0.3 },
                    }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  className="md:col-span-2 flex justify-center mt-2 sm:mt-3 lg:mt-4 font-inter-tight"
                  variants={buttonVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="relative overflow-hidden bg-gradient-to-r from-[#ed1d24] to-[#ff3d3d] hover:from-[#ff3d3d] hover:to-[#ed1d24] cursor-pointer text-white px-8 sm:px-9 lg:px-10 py-2.5 sm:py-2.5 lg:py-3 rounded-md text-[15px] sm:text-[15px] lg:text-base font-semibold transition-all w-full sm:w-auto group"
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    {/* Button shimmer effect */}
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
                      {isSubmitting ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 1.4 }}
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          </motion.svg>
                        </>
                      )}
                    </span>
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT : CONTACT INFO */}
            <motion.div
              className="font-open-sans text-[#282828] flex flex-col justify-center"
              variants={infoSectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.h2
                className="text-[18px] sm:text-[20px] lg:text-[22px] font-normal font-inter-tight mb-8 sm:mb-10 lg:mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                How to locate us
              </motion.h2>

              <motion.p
                className="font-bold text-[#0C121F] mb-2"
                custom={0}
                variants={infoItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                M/s. PSPN Automation
              </motion.p>

              <motion.p
                className="leading-relaxed mb-4 text-[15px] sm:text-[15px] lg:text-base"
                custom={1}
                variants={infoItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span className="font-bold text-[#0C121F]">Address:</span>{" "}
                483/2, Shyam Nagar Road, Ground Floor, Near: Dum Dum Park Bazar,
                Opposite: Natural City, Dum Dum, Kolkata, Pin: 700055, W.B.,
                India
              </motion.p>

              <motion.p
                className="mb-2 text-[15px] sm:text-[15px] lg:text-base"
                custom={2}
                variants={infoItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span className="font-bold text-[#0C121F]">Mobile No:</span>{" "}
                <motion.span
                  onClick={handlePhoneClick}
                  className="text-[#0C121F] cursor-pointer hover:underline inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  +919433493686 / +918617203595
                </motion.span>
              </motion.p>

              <motion.p
                className="mb-2 text-[15px] sm:text-[15px] lg:text-base"
                custom={2}
                variants={infoItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span className="font-bold text-[#0C121F]">Landline:</span>{" "}
                <motion.span
                  // onClick={handlePhoneClick}
                  className="text-[#0C121F] cursor-pointer hover:underline inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  +91-3335673518
                </motion.span>
              </motion.p>

              <motion.p
                className="text-[15px] sm:text-[15px] lg:text-base"
                custom={3}
                variants={infoItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <span className="font-bold text-[#0C121F]">E-mail:</span>{" "}
                <motion.span
                  onClick={handleEmailClick}
                  className="text-[#0C121F] cursor-pointer hover:underline inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  pspnautomation@gmail.com
                </motion.span>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* PHONE NUMBER MODAL */}
      <AnimatePresence>
        {showPhoneModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={() => setShowPhoneModal(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-lg p-5 sm:p-6 max-w-md w-full shadow-xl"
              onClick={(e) => e.stopPropagation()}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.h3
                className="text-lg sm:text-xl font-semibold text-[#0C121F] mb-3 sm:mb-4 font-inter-tight"
                variants={modalContentVariants}
              >
                Contact Numbers
              </motion.h3>
              <motion.p
                className="text-sm text-gray-600 mb-3 sm:mb-4 font-open-sans"
                variants={modalContentVariants}
              >
                {isMobile()
                  ? "Select a number to call:"
                  : "Click to copy number:"}
              </motion.p>
              <div className="space-y-2.5 sm:space-y-3">
                <motion.button
                  onClick={() => handlePhoneSelect("+919433493686")}
                  className="w-full p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition font-open-sans relative"
                  variants={modalContentVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold text-[#0C121F] text-sm sm:text-base">
                    +91 94334 93686
                  </div>
                  {copiedNumber === "+919433493686" && (
                    <motion.span
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-green-600 text-xs sm:text-sm"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                    >
                      Copied!
                    </motion.span>
                  )}
                </motion.button>
                <motion.button
                  onClick={() => handlePhoneSelect("+918617203595")}
                  className="w-full p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition font-open-sans relative"
                  variants={modalContentVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold text-[#0C121F] text-sm sm:text-base">
                    +91 86172 03595
                  </div>
                  {copiedNumber === "+918617203595" && (
                    <motion.span
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-green-600 text-xs sm:text-sm"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                    >
                      Copied!
                    </motion.span>
                  )}
                </motion.button>
              </div>
              <motion.button
                onClick={() => setShowPhoneModal(false)}
                className="cursor-pointer w-full mt-5 sm:mt-6 px-4 py-2 bg-[#002b4f] hover:bg-[#003b6f] text-white rounded-md transition font-inter-tight text-sm sm:text-base"
                variants={modalContentVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactMessageSection;
