import { useState } from "react";
import Image from "next/image";

const DetailImageSlider = ({ images }) => {
  console.log(images.photos, "data slides image")
  const slides = images.photos || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  
  const goToNext = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  
  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <div className="relative h-full">
      <div className="absolute top-1/2 left-8 transform -translate-y-1/2 text-5xl text-white z-10 cursor-pointer" onClick={goToPrevious}>
        ❰
      </div>
      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 text-5xl text-white z-10 cursor-pointer" onClick={goToNext}>
        ❱
      </div>
      <div className="w-full h-full rounded-lg overflow-hidden">
        {slides.length > 0 ? (
          <Image 
            src={slides[currentIndex].url} 
            alt="" 
            // layout="fill"
            objectFit="cover"
            height={360}
            width={668}
          />
        ) : (
          <Image 
            src="https://via.placeholder.com/668x360" 
            alt="Placeholder" 
            // layout="fill"
            objectFit="cover"
            height={360}
            width={668}
          />
        )}
      </div>
      <div className="flex justify-center space-x-1">
        {slides.map((slide, slideIndex) => (
          <div className="m-1 cursor-pointer text-xl" key={slideIndex} onClick={() => goToSlide(slideIndex)}>
            ●
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailImageSlider;
