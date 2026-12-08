import { motion, cubicBezier } from "framer-motion";
import { useEffect, useState } from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { Link } from "react-router-dom";
import footerBg from "../assets/footerBg.png";
import logo from "../assets/pspnLogo.jpg";

const Footer = () => {
  const [isInView, setIsInView] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    const footerElement = document.getElementById("animated-footer");
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  // Product lists
  const productList = [
    { name: "PID & Process Controllers", slug: "pid-process-controller" },
    {
      name: "Multi Loop Process & Profile Controllers",
      slug: "multi-loop-process-profile-controllers",
    },
    { name: "Indicators & Alarm Unit", slug: "indicators-alarm-unit" },
    { name: "Recorder/Controller", slug: "recorder-controller" },
    {
      name: "Paperless Graphic Recorders & Data Acquisition Device",
      slug: "paperless-graphic-recorders-data-acquisition-device",
    },
    {
      name: "Heater Power Controller & Thyristor Controller",
      slug: "heater-power-controller-thyristor-controller",
    },
    {
      name: "Solid State Relay & Power Switch",
      slug: "solid-state-relay-power-switch",
    },
  ];

  const moreProducts = [
    { name: "Machine Control & Process Automation", slug: "machine-control" },
    { name: "Heaters", slug: "heaters" },
    { name: "I/O Signal Conditioning", slug: "io-signal-conditioning" },
    { name: "Probes", slug: "probes" },
    { name: "Sensors", slug: "sensors" },
    { name: "Softwares", slug: "softwares" },
    { name: "Flow Meter & Transmitter", slug: "flow-meter-transmitter" },
  ];

  // Social media links
  const socialLinks = [
    {
      Icon: FaLinkedinIn,
      url: "https://www.linkedin.com/in/pinaki-chakraborty-86a8461a4",
    },
    { Icon: FaInstagram, url: "https://instagram.com" },
    {
      Icon: FaFacebookF,
      url: "https://www.facebook.com/profile.php?id=61586239797711",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: cubicBezier(0.25, 0.46, 0.45, 0.94) },
    },
  };

  const socialIconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: (i: number) => ({
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.34, 1.56, 0.64, 1),
        delay: 0.5 + i * 0.1,
      },
    }),
    hover: { scale: 1.1, rotate: 5, transition: { duration: 0.3 } },
  };

  const linkItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: cubicBezier(0.25, 0.46, 0.45, 0.94),
        delay: 0.3 + i * 0.05,
      },
    }),
    hover: { x: 5, color: "#D9D9D9", transition: { duration: 0.2 } },
  };

  const backgroundImageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 0.5,
      transition: { duration: 1.5, ease: cubicBezier(0.25, 0.46, 0.45, 0.94) },
    },
  };

  return (
    <>
      <footer
        id="animated-footer"
        className="relative bg-[#ed1c23]/78 text-white overflow-hidden font-inter-tight"
      >
        {/* Animated Background Image */}
        <motion.img
          src={footerBg}
          className="absolute bottom-0 left-0 w-[60%] md:w-[50%] lg:w-[60%] h-auto object-cover pointer-events-none md:opacity-100"
          alt="footer background"
          variants={backgroundImageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        />

        <motion.div
          className="relative max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 py-6 md:py-8 z-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Top CTA */}
          <motion.div className="mb-6 md:mb-6" variants={itemVariants}>
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Ready to work with us?
            </motion.h2>
            <motion.p
              className="text-white text-sm sm:text-base mt-2 md:mt-3 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join us to experience cutting-edge industrial solutions that drive
              innovation, lasting success.
            </motion.p>
          </motion.div>

          <motion.div
            className="border-t border-white/49 mb-6 md:mb-8"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
          />

          {/* Footer Grid */}
          <div className="space-y-8 md:space-y-0">
            {/* ── Brand Section — Mobile only ── */}
            <motion.div
              className="lg:hidden"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.div
                className="flex items-center gap-2 md:gap-3 mb-4"
                variants={itemVariants}
              >
                <motion.img
                  src={logo}
                  alt="PSPN Automation Logo"
                  className="w-16 h-16 md:w-20 md:h-20 object-contain"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6, ease: "backOut" }}
                />
                <motion.span
                  className="text-white text-xl md:text-2xl italic"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  PSPN Automation
                </motion.span>
              </motion.div>

              <motion.p
                className="text-white text-sm md:text-base leading-relaxed mb-5 md:mb-6 max-w-md"
                variants={itemVariants}
              >
                Precision Manufacturing Delivering Quality, Innovation,
                Reliability, and Industrial Excellence
              </motion.p>

              <motion.div
                className="flex gap-3 md:gap-4"
                variants={containerVariants}
              >
                {socialLinks.map(({ Icon, url }, i) => (
                  <motion.a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-9 h-9 md:w-10 md:h-10 rounded-full border border-[#D9D9D9] flex items-center justify-center overflow-hidden group cursor-pointer"
                    custom={i}
                    variants={socialIconVariants}
                    whileHover="hover"
                  >
                    <span className="absolute inset-0 bg-[#D9D9D9] translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out" />
                    <Icon className="relative z-10 text-base md:text-lg text-[#D9D9D9] group-hover:text-black transition-colors duration-300" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* ── ROW 1 (desktop): Brand + Quick Links + Product List + More Products ── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {/* Brand — desktop only */}
              <motion.div
                className="hidden lg:block col-span-1"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <motion.div
                  className="flex items-center gap-3 mb-4"
                  variants={itemVariants}
                >
                  <motion.img
                    src={logo}
                    alt="PSPN Automation Logo"
                    className="w-36 h-24 object-contain"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6, ease: "backOut" }}
                  />
                </motion.div>

                <motion.p
                  className="text-white text-base leading-relaxed mb-6"
                  variants={itemVariants}
                >
                  Precision Manufacturing Delivering Quality, Innovation,
                  Reliability, and Industrial Excellence
                </motion.p>

                <motion.div className="flex gap-4" variants={containerVariants}>
                  {socialLinks.map(({ Icon, url }, i) => (
                    <motion.a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-10 h-10 rounded-full border border-[#D9D9D9] flex items-center justify-center overflow-hidden group cursor-pointer"
                      custom={i}
                      variants={socialIconVariants}
                      whileHover="hover"
                    >
                      <span className="absolute inset-0 bg-[#D9D9D9] translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out" />
                      <Icon className="relative z-10 text-lg text-[#D9D9D9] group-hover:text-black transition-colors duration-300" />
                    </motion.a>
                  ))}
                </motion.div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                className="col-span-1"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <motion.h4
                  className="text-base md:text-lg font-semibold mb-4 md:mb-5"
                  variants={itemVariants}
                >
                  Quick Links
                </motion.h4>
                <ul className="space-y-2 md:space-y-3 text-white text-sm md:text-base">
                  {[
                    { name: "Home", path: "/" },
                    { name: "About Us", path: "/about-us" },
                    { name: "Careers", path: "/careers" },
                    { name: "Gallery", path: "/gallery" },
                    { name: "Contact Us", path: "/contact-us" },
                  ].map((link, i) => (
                    <motion.li
                      key={i}
                      custom={i}
                      variants={linkItemVariants}
                      whileHover="hover"
                      className="cursor-pointer"
                    >
                      <Link to={link.path} className="block">
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Product List */}
              <motion.div
                className="col-span-1"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <motion.h4
                  className="text-base md:text-lg font-semibold mb-4 md:mb-5"
                  variants={itemVariants}
                >
                  Product List
                </motion.h4>
                <ul className="space-y-2 md:space-y-3 text-white text-sm md:text-base">
                  {productList.map((product, i) => (
                    <motion.li
                      key={i}
                      custom={i}
                      variants={linkItemVariants}
                      whileHover="hover"
                      className="hover:text-[#D9D9D9] cursor-pointer transition-colors"
                    >
                      <Link to={`/${product.slug}`}>{product.name}</Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* More Products */}
              <motion.div
                className="col-span-1"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <motion.h4
                  className="text-base md:text-lg font-semibold mb-4 md:mb-5"
                  variants={itemVariants}
                >
                  More Products
                </motion.h4>
                <ul className="space-y-2 md:space-y-3 text-white text-sm md:text-base">
                  {moreProducts.map((product, i) => (
                    <motion.li
                      key={i}
                      custom={i}
                      variants={linkItemVariants}
                      whileHover="hover"
                      className="hover:text-[#D9D9D9] cursor-pointer transition-colors"
                    >
                      <Link to={`/${product.slug}`}>{product.name}</Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* ── DIVIDER between rows ── */}
            <motion.div
              className="border-t border-white/20 my-6 md:my-8"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
            />

            {/* ── ROW 2: Company Information — full width, horizontal layout ── */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.h4
                className="text-base md:text-lg font-semibold mb-4 md:mb-5 text-left md:text-center"
                variants={itemVariants}
              >
                Company Information
              </motion.h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 text-white text-sm md:text-base">
                {/* Landline */}
                <motion.div
                  custom={0}
                  variants={linkItemVariants}
                  className="flex flex-col gap-1"
                >
                  <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    Landline
                  </span>
                  <a
                    href="tel:+913335673518"
                    className="hover:text-[#D9D9D9] transition-colors font-medium whitespace-nowrap"
                  >
                    +91 3335673518
                  </a>
                </motion.div>

                {/* Mobile */}
                <motion.div
                  custom={1}
                  variants={linkItemVariants}
                  className="flex flex-col gap-1"
                >
                  <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    Mobile
                  </span>
                  <button
                    onClick={() => setShowCallModal(true)}
                    className="text-left bg-transparent border-none text-white text-sm md:text-base cursor-pointer p-0 flex flex-col gap-0.5"
                  >
                    <span className="hover:text-[#D9D9D9] transition-colors font-medium whitespace-nowrap block">
                      +91 9433493686
                    </span>
                    <span className="hover:text-[#D9D9D9] transition-colors font-medium whitespace-nowrap block">
                      +91 8617203595
                    </span>
                  </button>
                </motion.div>

                {/* Email */}
                <motion.div
                  custom={2}
                  variants={linkItemVariants}
                  className="flex flex-col gap-1"
                >
                  <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    Email
                  </span>
                  <a
                    href="mailto:pspnautomation@gmail.com"
                    className="hover:text-[#D9D9D9] transition-colors font-medium break-all"
                  >
                    pspnautomation@gmail.com
                  </a>
                </motion.div>

                {/* Address */}
                <motion.div
                  custom={3}
                  variants={linkItemVariants}
                  className="flex flex-col gap-1 sm:col-span-1 md:col-span-1 lg:col-span-1"
                >
                  <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    Address
                  </span>
                  <a
                    href="https://maps.google.com/?q=483/2+Shyam+Nagar+Road+Dum+Dum+Kolkata+700055"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D9D9D9] transition-colors font-medium leading-snug"
                  >
                    483/2, Shyam Nagar Road,
                    <br />
                    Dum Dum, Kolkata 700055
                  </a>
                </motion.div>

                {/* Working Hours */}
                <motion.div
                  custom={4}
                  variants={linkItemVariants}
                  className="flex flex-col gap-1"
                >
                  <span className="text-white/60 text-xs font-medium uppercase tracking-wider">
                    Working Hours
                  </span>
                  <span className="font-medium">10am – 6pm</span>
                  <span className="text-white/80 text-xs">
                    Monday – Saturday
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom */}
          <motion.div
            className="border-t border-white/49 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-white text-xs sm:text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1, ease: "backOut" }}
              className="inline-block"
            >
              © PSPN Automation | Copyright Reserved - 2021-
              {new Date().getFullYear()}
            </motion.div>
          </motion.div>
        </motion.div>
      </footer>

      {/* Call Modal */}
      {showCallModal && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowCallModal(false)}
        >
          <motion.div
            className="bg-white text-black rounded-2xl shadow-2xl p-6 w-full max-w-sm"
            initial={{ scale: 0.85, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-lg font-semibold text-gray-800">
                Choose a number to call
              </h3>
              <button
                onClick={() => setShowCallModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <p className="text-sm text-gray-400 mb-5">
              Select which number you'd like to dial
            </p>

            <div className="space-y-3">
              {[
                {
                  label: "Number 1",
                  number: "+91 9433493686",
                  href: "tel:+919433493686",
                },
                {
                  label: "Number 2",
                  number: "+91 8617203595",
                  href: "tel:+918617203595",
                },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  className="flex items-center gap-4 w-full p-4 rounded-xl border-2 border-gray-100 hover:border-[#ed1c23] hover:bg-[#ed1c23]/5 transition-all group"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.3 }}
                  onClick={() => setShowCallModal(false)}
                >
                  <div className="w-11 h-11 rounded-full bg-[#ed1c23]/10 flex items-center justify-center group-hover:bg-[#ed1c23]/20 transition-colors shrink-0">
                    <svg
                      className="w-5 h-5 text-[#ed1c23]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-gray-800 font-semibold text-base">
                      {item.number}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 text-gray-300 group-hover:text-[#ed1c23] ml-auto transition-colors"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.a>
              ))}
            </div>

            <button
              onClick={() => setShowCallModal(false)}
              className="mt-4 w-full py-2.5 rounded-xl text-sm text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Footer;
