import React from "react";
import ProductCard from "./ProductCard";

export interface Product {
  id: string;
  imageUrl: string;
  title: string;
  imageAlt?: string;
  pdfUrl: string;
}

interface ProductGridProps {
  products: Product[];
  onEnquireClick: (productName: string) => void;
  layout?: "grid" | "flex-centered";
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onEnquireClick,
  layout = "grid",
}) => {
  if (layout === "flex-centered") {
    return (
      <div className="flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-full sm:max-w-[calc(50%-12px)] lg:max-w-[calc(33.333%-21.33px)] xl:max-w-[calc(25%-24px)]"
          >
            <ProductCard
              imageUrl={product.imageUrl}
              title={product.title}
              imageAlt={product.imageAlt}
              pdfUrl={product.pdfUrl}
              onEnquireClick={onEnquireClick}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          imageUrl={product.imageUrl}
          title={product.title}
          imageAlt={product.imageAlt}
          pdfUrl={product.pdfUrl}
          onEnquireClick={onEnquireClick}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
