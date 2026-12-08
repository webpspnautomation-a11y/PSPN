import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import banner1 from "../../assets/banner1.jpg";
import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.jpeg";
import banner4 from "../../assets/banner4.jpg";
import banner5 from "../../assets/banner5.jpg";
import banner6 from "../../assets/banner6.jpg";

interface CarouselItem {
  image: string;
  category: string;
  title?: string;
}

interface CarouselProps {
  items?: CarouselItem[];
  autoplayInterval?: number;
}

const Banner: React.FC<CarouselProps> = ({
  items = [
    { image: banner1, category: "pid-process-controller" },
    {
      image: banner2,
      category: "paperless-graphic-recorders-data-acquisition-device",
    },
    { image: banner3, category: "softwares" },
    {
      image: banner4,
      category: "heater-power-controller-thyristor-controller",
    },
    { image: banner5, category: "heaters" },
    { image: banner6, category: "probes" },
  ],
  autoplayInterval = 4000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  }, [items.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleImageClick = (category: string) => {
    navigate(`/${category}`);
  };

  // Autoplay - only runs when not hovered
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(nextSlide, autoplayInterval);
      return () => clearInterval(interval);
    }
  }, [nextSlide, autoplayInterval, isHovered]);

  return (
    <div className="w-full mx-auto">
      <div
        className="relative overflow-hidden rounded-none shadow-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item, index) => (
            <div key={index} className="min-w-full">
              <img
                src={item.image}
                alt={`Slide ${index + 1}`}
                className="w-full h-[300px] md:h-[450px] lg:h-[700px] cursor-pointer"
                loading={index === 0 ? "eager" : "lazy"}
                onClick={() => handleImageClick(item.category)}
              />
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 rounded-full p-2"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 text-white cursor-pointer" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 rounded-full p-2"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 text-white cursor-pointer" />
        </button>
      </div>

      {/* Dots - Now below the image */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
              index === currentIndex ? "bg-black" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
