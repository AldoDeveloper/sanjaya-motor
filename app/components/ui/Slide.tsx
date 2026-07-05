// Slideshow.tsx
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Slide {
  id: number;
  imageUrl: string;
  title?: string;
  description?: string;
}

interface SlideshowProps {
  slides: Slide[];
  autoPlay?: boolean;
  interval?: number;
  showIndicators?: boolean;
  showArrows?: boolean;
  slidesPerView?: number | { xs?: number; sm?: number; md?: number; lg?: number; xl?: number };
  gap?: number;
  cardClassName?: string;
}

const Slideshow: React.FC<SlideshowProps> = ({
  slides,
  autoPlay = true,
  interval = 3000,
  showIndicators = true,
  showArrows = true,
  slidesPerView = { xs: 1, sm: 2, md: 3, lg: 4 },
  gap = 16,
  cardClassName = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Responsive slidesPerView
  const [currentSlidesPerView, setCurrentSlidesPerView] = useState(1);

  // Fungsi untuk menentukan slidesPerView berdasarkan lebar layar
  const getSlidesPerView = useCallback(() => {
    if (typeof slidesPerView === 'number') {
      return slidesPerView;
    }

    const width = window.innerWidth;
    const breakpoints = {
      xl: 1280,
      lg: 1024,
      md: 768,
      sm: 640,
      xs: 0,
    };

    if (width >= breakpoints.xl && slidesPerView.xl) {
      return slidesPerView.xl;
    } else if (width >= breakpoints.lg && slidesPerView.lg) {
      return slidesPerView.lg;
    } else if (width >= breakpoints.md && slidesPerView.md) {
      return slidesPerView.md;
    } else if (width >= breakpoints.sm && slidesPerView.sm) {
      return slidesPerView.sm;
    } else if (slidesPerView.xs) {
      return slidesPerView.xs;
    }
    return 1;
  }, [slidesPerView]);

  // Update slidesPerView saat resize
  useEffect(() => {
    const handleResize = () => {
      const newSlidesPerView = getSlidesPerView();
      if (newSlidesPerView !== currentSlidesPerView) {
        setCurrentSlidesPerView(newSlidesPerView);
        // Reset index jika perlu
        const newTotalPages = Math.ceil(slides.length / newSlidesPerView);
        if (currentIndex >= newTotalPages) {
          setCurrentIndex(0);
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [getSlidesPerView, currentSlidesPerView, slides.length, currentIndex]);

  const totalPages = Math.ceil(slides.length / currentSlidesPerView);
  
  useEffect(() => {
    if (currentIndex >= totalPages) {
      setCurrentIndex(0);
    }
  }, [totalPages, currentIndex]);

  const nextSlide = useCallback(() => {
    if (isTransitioning || slides.length === 0 || totalPages === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  }, [totalPages, isTransitioning, slides.length]);

  const prevSlide = useCallback(() => {
    if (isTransitioning || slides.length === 0 || totalPages === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalPages - 1 : prevIndex - 1
    );
  }, [totalPages, isTransitioning, slides.length]);

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex || slides.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!autoPlay || slides.length === 0 || isPaused || totalPages <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, nextSlide, slides.length, isPaused, totalPages]);

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX - touchEndX > 50) {
      nextSlide();
    } else if (touchStartX - touchEndX < -50) {
      prevSlide();
    }
    setTouchStartX(0);
    setTouchEndX(0);
  };

  if (slides.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 sm:h-64 md:h-80 lg:h-96 bg-gray-100 rounded-lg">
        <p className="text-gray-500 text-sm sm:text-base">No slides available</p>
      </div>
    );
  }

  // Hitung lebar slide dengan gap
  const slideWidth = `calc(${100 / currentSlidesPerView}% - ${gap * (currentSlidesPerView - 1) / currentSlidesPerView}px)`;
  
  // Default card styling
  const defaultCardClass = `
    bg-white rounded-xl shadow-lg overflow-hidden
    transition-all duration-300 hover:shadow-2xl hover:-translate-y-1
    ${cardClassName}
  `;

  return (
    <div 
      className="relative w-full max-w-7xl mx-auto px-2 xs:px-3 sm:px-4 md:px-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      ref={containerRef}
    >
      {/* Container slides dengan padding untuk efek card */}
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            width: '100%',
            padding: '6px 0 xs:8px 0 sm:8px 0',
          }}
        >
          {slides.map((slide, index) => {
            const slidePosition = index % currentSlidesPerView;
            
            return (
              <div
                key={slide.id}
                className="flex-shrink-0"
                style={{ 
                  width: slideWidth,
                  paddingLeft: slidePosition === 0 ? 0 : `${gap / 2}px`,
                  paddingRight: slidePosition === currentSlidesPerView - 1 ? 0 : `${gap / 2}px`,
                }}
              >
                {/* Card Container */}
                <div className={defaultCardClass}>
                  {/* Image Container */}
                  <div className="relative w-full overflow-hidden bg-gray-200"
                    style={{ 
                      height: 'clamp(180px, 30vh, 320px)'
                    }}
                  >
                    <img
                      src={slide.imageUrl}
                      alt={slide.title || `Slide ${slide.id}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/800x600/cccccc/ffffff?text=Image+Not+Found';
                      }}
                    />
                    
                    {/* Badge/Overlay minimalis */}
                    <div className="absolute top-2 left-2 xs:top-3 xs:left-3">
                      <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] xs:text-xs px-1.5 py-0.5 xs:px-2 xs:py-1 rounded-full">
                        {index + 1}
                      </span>
                    </div>

                    {/* Gradient overlay untuk judul di gambar (jika tidak ada deskripsi) */}
                    {slide.title && !slide.description && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 xs:p-3 sm:p-4">
                        <h3 className="text-white font-bold text-xs xs:text-sm sm:text-base md:text-lg line-clamp-1">
                          {slide.title}
                        </h3>
                      </div>
                    )}
                  </div>
                  
                  {/* Content Card */}
                  {(slide.title || slide.description) && (
                    <div className="p-2 xs:p-3 sm:p-4 md:p-5">
                      {slide.title && (
                        <h3 className="text-gray-800 font-bold 
                          text-xs xs:text-sm sm:text-base md:text-lg
                          mb-0.5 xs:mb-1 sm:mb-1.5 md:mb-2
                          line-clamp-1"
                        >
                          {slide.title}
                        </h3>
                      )}
                      {slide.description && (
                        <p className="text-gray-600 
                          text-[10px] xs:text-xs sm:text-sm md:text-base
                          line-clamp-2 sm:line-clamp-2 md:line-clamp-3
                          leading-relaxed"
                        >
                          {slide.description}
                        </p>
                      )}
                      
                      {/* Tombol aksi (opsional) - hidden di mobile */}
                      <button className="mt-1 xs:mt-1.5 sm:mt-2 md:mt-3 
                        text-blue-500 text-[10px] xs:text-xs sm:text-sm 
                        font-medium hover:text-blue-600 transition-colors
                        inline-flex items-center group"
                      >
                        Lihat Detail
                        <svg className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows - Responsive visibility */}
      {showArrows && slides.length > currentSlidesPerView && totalPages > 1 && (
        <>
          <button
            onClick={prevSlide}
            className={`
              absolute top-1/2 -translate-y-1/2
              bg-white/90 hover:bg-white active:bg-gray-100
              text-gray-800 
              rounded-full 
              shadow-lg hover:shadow-xl
              transition-all duration-200 
              hover:scale-110 active:scale-95
              focus:outline-none focus:ring-2 focus:ring-blue-400
              disabled:opacity-50 disabled:cursor-not-allowed
              z-10
              ${currentSlidesPerView <= 1 
                ? 'left-0 sm:left-2 md:left-4 p-1.5 xs:p-2 sm:p-2.5 md:p-3 -ml-1 sm:-ml-2' 
                : 'left-0 sm:left-1 md:left-2 p-1 xs:p-1.5 sm:p-2 md:p-2.5 -ml-0.5 sm:-ml-1'
              }
            `}
            aria-label="Previous slide"
            disabled={isTransitioning}
          >
            <svg
              className={`${currentSlidesPerView <= 1 
                ? 'w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6' 
                : 'w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className={`
              absolute top-1/2 -translate-y-1/2
              bg-white/90 hover:bg-white active:bg-gray-100
              text-gray-800 
              rounded-full 
              shadow-lg hover:shadow-xl
              transition-all duration-200 
              hover:scale-110 active:scale-95
              focus:outline-none focus:ring-2 focus:ring-blue-400
              disabled:opacity-50 disabled:cursor-not-allowed
              z-10
              ${currentSlidesPerView <= 1 
                ? 'right-0 sm:right-2 md:right-4 p-1.5 xs:p-2 sm:p-2.5 md:p-3 -mr-1 sm:-mr-2' 
                : 'right-0 sm:right-1 md:right-2 p-1 xs:p-1.5 sm:p-2 md:p-2.5 -mr-0.5 sm:-mr-1'
              }
            `}
            aria-label="Next slide"
            disabled={isTransitioning}
          >
            <svg
              className={`${currentSlidesPerView <= 1 
                ? 'w-3 h-3 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6' 
                : 'w-2.5 h-2.5 xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Mobile swipe indicators */}
          <div className="sm:hidden absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none z-10" />
          <div className="sm:hidden absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none z-10" />
        </>
      )}

      {/* Indicators - Responsive */}
      {showIndicators && totalPages > 1 && (
        <div className="flex justify-center items-center space-x-1 xs:space-x-1.5 sm:space-x-2 mt-3 xs:mt-3.5 sm:mt-4 md:mt-5 lg:mt-6">
          {Array.from({ length: Math.min(totalPages, 10) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full 
                ${index === currentIndex
                  ? 'bg-blue-500 w-5 xs:w-6 sm:w-7 md:w-8 h-1.5 xs:h-1.5 sm:h-2'
                  : 'bg-gray-300 hover:bg-gray-400 w-1.5 xs:w-2 sm:w-2.5 h-1.5 xs:h-1.5 sm:h-2'
                }`}
              aria-label={`Go to page ${index + 1}`}
              disabled={isTransitioning}
            />
          ))}
          {totalPages > 10 && (
            <span className="text-xs text-gray-500 ml-1">...</span>
          )}
        </div>
      )}

      {/* Page counter - Responsive */}
      {totalPages > 1 && (
        <div className="absolute top-1.5 xs:top-2 sm:top-3 md:top-4 
          right-1.5 xs:right-2 sm:right-3 md:right-4 
          bg-black/50 backdrop-blur-sm 
          text-white 
          text-[8px] xs:text-[10px] sm:text-xs 
          px-1 xs:px-1.5 sm:px-2 md:px-2.5 
          py-0.5 
          rounded-full 
          font-medium
          z-20"
        >
          <span className="hidden xs:inline">{currentIndex + 1} / {totalPages}</span>
          <span className="xs:hidden">{currentIndex + 1}/{totalPages}</span>
        </div>
      )}

      {/* Info slides per view - untuk debugging (optional) */}
      <div className="text-center mt-2 text-[10px] xs:text-xs text-gray-400">
        {currentSlidesPerView} slide{currentSlidesPerView > 1 ? 's' : ''} per view
      </div>
    </div>
  );
};

export default Slideshow;