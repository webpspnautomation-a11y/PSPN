import { ExternalLink } from "lucide-react";
import { motion, type Variants } from "framer-motion";

interface PDFItem {
  name: string;
  file: string;
}

interface ProductDatasheetsProps {
  title?: string;
  pdfList: PDFItem[];
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const ProductDatasheets = ({
  title = "Available Product Datasheets",
  pdfList,
}: ProductDatasheetsProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 lg:p-6">
      <h3 className="text-base sm:text-lg font-semibold text-[#141414] mb-4 sm:mb-5 lg:mb-6 font-inter-tight">
        {title}
      </h3>

      {/* ANIMATED GRID - Individual card animations */}
      <div
        className="
          grid gap-3 sm:gap-4
          grid-cols-1
          sm:[grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]
          lg:[grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]
        "
      >
        {pdfList.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15, // Triggers when 15% of card is visible
              margin: "-20px", // Adjusts trigger point
            }}
            className="
              flex items-center justify-between
              gap-3 sm:gap-4
              p-3 sm:p-4
              rounded-lg sm:rounded-lg
              border border-gray-200
              bg-white
              transition-all duration-300
              hover:border-[#011045]
              hover:shadow-md
              group
              w-full
            "
          >
            {/* LEFT - Product name */}
            <span
              className="
              text-xs sm:text-sm font-semibold text-[#141414]
              line-clamp-1 sm:line-clamp-2
              pr-2
            "
            >
              {item.name}
            </span>

            {/* RIGHT - Download button */}
            <a
              href={item.file}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-1 sm:gap-2
                text-xs sm:text-sm font-medium
                text-[#011045]
                whitespace-nowrap
                transition-all
                group-hover:gap-2 sm:group-hover:gap-3
                flex-shrink-0
                px-2 py-1 sm:px-0 sm:py-0
              "
            >
              <span className="hidden sm:inline">Download PDF</span>
              <span className="inline sm:hidden">PDF</span>
              <ExternalLink size={14} className="sm:size-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProductDatasheets;
