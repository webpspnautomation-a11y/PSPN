import React, { useState } from "react";

interface ProductCardProps {
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
  onEnquireClick: (productName: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  title,
  imageAlt = "Product image",
  pdfUrl,
  onEnquireClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenPDF = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Open PDF in a new tab
    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  const handleEnquireNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Call the parent handler to open modal with product name
    onEnquireClick(title);
  };

  return (
    <div className="bg-white rounded-lg border border-[#ACACAC] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group h-full flex flex-col">
      {/* Image Container with Hover Overlay */}
      <div
        className="bg-white p-4 sm:p-6 flex items-center justify-center h-48 sm:h-56 md:h-64 lg:h-72 relative flex-shrink-0"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={imageUrl}
          alt={imageAlt}
          className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {/* Hover Overlay - Desktop Only */}
        <div
          className={`hidden sm:flex absolute inset-0 bg-black/60 flex-col items-center justify-center gap-4 p-4 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <button
            onClick={handleOpenPDF}
            className="bg-[#ed1c23] hover:bg-[#c11a20] text-white cursor-pointer font-medium py-3 px-8 rounded-md transition-all duration-200 flex items-center gap-2 text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>View Specification</span>
          </button>

          <button
            onClick={handleEnquireNow}
            className="bg-white hover:bg-gray-50 text-[#ed1c23] cursor-pointer font-medium py-3 px-8 rounded-md transition-all duration-200 flex items-center gap-2 text-sm sm:text-base border-2 border-[#ed1c23] shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span>Enquire Now</span>
          </button>
        </div>

        {/* Mobile Buttons - Always Visible on Mobile */}
        <div className="sm:hidden absolute bottom-2 left-2 right-2 flex gap-2">
          <button
            onClick={handleOpenPDF}
            className="flex-1 bg-[#ed1c23] text-white font-medium py-2 px-3 rounded text-xs flex items-center justify-center gap-1.5 shadow-md active:shadow-lg active:scale-95 transition-all"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>PDF</span>
          </button>
          <button
            onClick={handleEnquireNow}
            className="flex-1 bg-white text-[#ed1c23] font-medium py-2 px-3 rounded text-xs border border-[#ed1c23] flex items-center justify-center gap-1.5 shadow-md active:shadow-lg active:scale-95 transition-all"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span>Enquire</span>
          </button>
        </div>
      </div>

      {/* Title Section - Dynamic Height with Flexbox */}
      <div className="bg-[#ed1c23] text-white text-center py-3 sm:py-4 px-3 sm:px-4 flex-grow flex items-center justify-center min-h-[3rem] sm:min-h-[4rem]">
        <h3 className="font-medium text-xs sm:text-sm md:text-base leading-snug">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default ProductCard;
