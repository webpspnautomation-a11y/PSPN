import { useState, useEffect } from "react";
import { useLocation, NavLink, Link } from "react-router-dom";
import logo from "../assets/pspnLogo.jpg";
import { ChevronDown, Menu, X } from "lucide-react";

const products = [
  {
    name: "PID & Process Controllers",
    slug: "pid-process-controller",
  },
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
  { name: "Machine Control & Process Automation", slug: "machine-control" },

  { name: "Heaters", slug: "heaters" },
  { name: "I/O Signal Conditioning", slug: "io-signal-conditioning" },
  { name: "Probes", slug: "probes" },
  { name: "Sensors", slug: "sensors" },

  { name: "Softwares", slug: "softwares" },
  {
    name: "Flow Meter & Transmitter",
    slug: "flow-meter-transmitter",
  },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded-md transition font-semibold ${
    isActive
      ? "bg-[#ed1c23] text-white"
      : "text-[#15141c] hover:bg-[#ed1c23] hover:text-white"
  }`;

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const location = useLocation();

  // Close dropdown and mobile menu when route changes
  useEffect(() => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileProductsOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="w-full bg-[#fff] font-inter-tight">
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
        {/* ================= MOBILE & TABLET (< 1025px) ================= */}
        <div className="lg:hidden">
          {/* Mobile/Tablet Header */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/">
              <img
                src={logo}
                alt="Logo"
                className="w-[180px] h-[48px] md:w-[220px] md:h-[58px] object-contain"
              />
            </Link>

            {/* Right Side - Call & Menu */}
            <div className="flex items-center gap-3">
              {/* Hamburger Menu */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="bg-[#ed1c23] text-white p-2 md:p-2.5 rounded-lg"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          {isMobileMenuOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40 top-[80px] md:top-[90px]">
              <div className="bg-white h-full overflow-y-auto">
                <nav className="flex flex-col p-6 gap-6">
                  {/* Nav Links */}
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `text-lg font-semibold px-4 py-2 rounded-md transition ${
                        isActive ? "bg-[#ed1c23] text-white" : "text-[#15141c]"
                      }`
                    }
                  >
                    HOME
                  </NavLink>

                  <NavLink
                    to="/about-us"
                    className={({ isActive }) =>
                      `text-lg font-semibold px-4 py-2 rounded-md transition ${
                        isActive ? "bg-[#ed1c23] text-white" : "text-[#15141c]"
                      }`
                    }
                  >
                    ABOUT US
                  </NavLink>

                  {/* Products Accordion */}
                  <div>
                    <button
                      onClick={() =>
                        setIsMobileProductsOpen(!isMobileProductsOpen)
                      }
                      className="flex items-center justify-between w-full text-lg px-4 py-2 font-semibold text-[#15141c]"
                    >
                      PRODUCT
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-300 ${
                          isMobileProductsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isMobileProductsOpen && (
                      <div className="mt-4 ml-4 flex flex-col gap-3">
                        {products.map((product) => (
                          <NavLink
                            key={product.slug}
                            to={`/${product.slug}`}
                            className={({ isActive }) =>
                              `text-lg font-semibold px-4 py-2 rounded-md transition ${
                                isActive
                                  ? "bg-[#ed1c23] text-white"
                                  : "text-[#15141c]"
                              }`
                            }
                          >
                            {product.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>

                  <NavLink
                    to="/gallery"
                    className={({ isActive }) =>
                      `text-lg font-semibold px-4 py-2 rounded-md transition ${
                        isActive ? "bg-[#ed1c23] text-white" : "text-[#15141c]"
                      }`
                    }
                  >
                    GALLERY
                  </NavLink>

                  <NavLink
                    to="/careers"
                    className={({ isActive }) =>
                      `text-lg font-semibold px-4 py-2 rounded-md transition ${
                        isActive ? "bg-[#ed1c23] text-white" : "text-[#15141c]"
                      }`
                    }
                  >
                    CAREERS
                  </NavLink>

                  <NavLink
                    to="/contact-us"
                    className={({ isActive }) =>
                      `text-lg font-semibold px-4 py-2 rounded-md transition ${
                        isActive ? "bg-[#ed1c23] text-white" : "text-[#15141c]"
                      }`
                    }
                  >
                    CONTACT US
                  </NavLink>
                </nav>
              </div>
            </div>
          )}
        </div>

        {/* ================= DESKTOP (>= 1025px) - ORIGINAL CODE ================= */}
        <div className="hidden lg:block">
          {/* ROW 2 */}
          <div className="flex items-center justify-between py-6">
            {/* LOGO */}
            <Link to="/">
              <img
                src={logo}
                alt="Logo"
                className="w-auto h-[68px] object-contain"
              />
            </Link>

            {/* NAV ITEMS */}
            <nav className="flex items-center gap-10 text-sm">
              <NavLink to="/" className={navLinkClass}>
                HOME
              </NavLink>

              <NavLink to="/about-us" className={navLinkClass}>
                ABOUT US
              </NavLink>

              {/* PRODUCT DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 font-semibold text-[#15141c] hover:text-[#ed1c23] transition">
                  PRODUCT
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute -left-140 top-full pt-4 z-50">
                    <div
                      className="w-[1020px] rounded-lg bg-white p-5 border-b-2 border-[#ed1c23]"
                      style={{ boxShadow: "1px -5px 25px -6px #0003" }}
                    >
                      <div className="grid grid-cols-4 gap-x-6 gap-y-4 text-sm font-medium">
                        {products.map((product) => (
                          <NavLink
                            key={product.slug}
                            to={`/${product.slug}`}
                            className={({ isActive }) =>
                              isActive
                                ? "bg-[#ed1c23] text-white px-3 py-2 rounded-md"
                                : "hover:bg-[#ed1c23] hover:text-white transition px-3 py-2 rounded-md"
                            }
                          >
                            {product.name}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/gallery" className={navLinkClass}>
                GALLERY
              </NavLink>

              <NavLink to="/careers" className={navLinkClass}>
                CAREERS
              </NavLink>

              <NavLink to="/contact-us" className={navLinkClass}>
                CONTACT US
              </NavLink>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
