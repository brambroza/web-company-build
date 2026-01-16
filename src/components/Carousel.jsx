
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const Carousel = ({ 
  items, 
  title, 
  autoPlayInterval = 5000, 
  aspectRatio = "aspect-video",
  linkPrefix = "" 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);

  // Calculate visible items based on screen size (simplified for this custom carousel logic)
  // For a single active slide carousel logic:
  
  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1 === items.length ? 0 : prevIndex + 1));
  }, [items.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 < 0 ? items.length - 1 : prevIndex - 1));
  }, [items.length]);

  useEffect(() => {
    if (!autoPlayInterval || isHovered || items.length <= 1) return;
    
    const interval = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlayInterval, isHovered, items.length, handleNext]);

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  if (!items || items.length === 0) return null;

  return (
    <div 
      className="w-full relative group overflow-hidden rounded-2xl bg-white shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header/Title Overlay if desired, or keep it outside */}
      {title && (
        <div className="absolute top-0 left-0 right-0 z-20 p-6 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
          <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight">{title}</h3>
        </div>
      )}

      {/* Main Slide Container */}
      <div className={cn("relative w-full overflow-hidden bg-gray-100", aspectRatio)}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                handleNext();
              } else if (swipe > swipeConfidenceThreshold) {
                handlePrev();
              }
            }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Image */}
            {items[currentIndex].image_url ? (
              <img
                src={items[currentIndex].image_url}
                alt={items[currentIndex].title}
                className="w-full h-full object-cover"
                draggable="false"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                <span className="text-lg">No Image Available</span>
              </div>
            )}
            
            {/* Content Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12 text-white">
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
               >
                 <h4 className="text-2xl md:text-4xl font-bold mb-2">{items[currentIndex].title}</h4>
                 {items[currentIndex].subtitle && (
                   <p className="text-gray-200 text-lg md:text-xl font-light mb-6 max-w-2xl line-clamp-2">
                     {items[currentIndex].subtitle}
                   </p>
                 )}
                 
                 {/* Only show button if we have a valid link logic or ID */}
                 {(linkPrefix || items[currentIndex].id) && (
                   <Link to={`${linkPrefix}`}>
                      <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/40 backdrop-blur-sm">
                        View Details
                      </Button>
                   </Link>
                 )}
               </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      {items.length > 1 && (
        <>
          <div className="absolute inset-y-0 left-4 z-20 flex items-center justify-center">
            <Button
              size="icon"
              variant="ghost"
              className={cn(
                "h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm border border-white/10 transition-all transform hover:scale-110",
                !isHovered && "opacity-0 md:opacity-0" // Hide on mobile/desktop unless hovered, adjusted via CSS logic usually but react state works
              )}
              style={{ opacity: isHovered ? 1 : 0 }}
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            >
              <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
            </Button>
          </div>

          <div className="absolute inset-y-0 right-4 z-20 flex items-center justify-center">
            <Button
              size="icon"
              variant="ghost"
              className={cn(
                "h-10 w-10 md:h-12 md:w-12 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm border border-white/10 transition-all transform hover:scale-110",
              )}
              style={{ opacity: isHovered ? 1 : 0 }}
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
              <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                   setDirection(idx > currentIndex ? 1 : -1);
                   setCurrentIndex(idx);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  idx === currentIndex 
                    ? "w-8 bg-white" 
                    : "w-2 bg-white/40 hover:bg-white/60"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Carousel;
