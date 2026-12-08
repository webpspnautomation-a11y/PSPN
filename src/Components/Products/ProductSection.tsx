import React from "react";
import ProductGrid, { type Product } from "./ProductGrid";

interface ProductSectionProps {
  title?: string;
  subtitle?: string;
  products: Product[];
  onEnquireClick: (productName: string) => void;
  layout?: "grid" | "flex-centered";
}

const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  subtitle,
  products,
  onEnquireClick,
  layout = "grid",
}) => {
  return (
    <section className="w-full font-inter-tight">
      <div className="max-w-[1920px] mx-auto ">
        {/* Section Header - Only render if title or subtitle exists */}
        {(title || subtitle) && (
          <div className="text-center mb-8 sm:mb-12">
            {title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#ed1c23] mb-3">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4">
                {subtitle}
              </p>
            )}
            <div className="mt-4 sm:mt-6 w-1/4 h-0.5 bg-gradient-to-r from-transparent via-[#ed1c23] to-transparent mx-auto"></div>
          </div>
        )}

        {/* Product Grid */}
        <ProductGrid
          products={products}
          onEnquireClick={onEnquireClick}
          layout={layout}
        />
      </div>
    </section>
  );
};

export default ProductSection;
