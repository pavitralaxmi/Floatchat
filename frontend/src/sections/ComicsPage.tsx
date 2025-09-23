import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Sample comic data
const comicData = [
  {
    id: 1,
    title: "Ocean Explorer",
    image: "https://via.placeholder.com/800x400?text=Ocean+Explorer+Comic",
    description: "Follow the adventures of Argo robots exploring the deep ocean."
  },
  {
    id: 2,
    title: "Data Dive",
    image: "https://via.placeholder.com/800x400?text=Data+Dive+Comic",
    description: "Visualizing ocean data has never been this exciting!"
  },
  {
    id: 3,
    title: "Climate Chronicles",
    image: "https://via.placeholder.com/800x400?text=Climate+Chronicles",
    description: "How Argo floats help us understand climate change."
  },
  {
    id: 4,
    title: "Marine Mysteries",
    image: "https://via.placeholder.com/800x400?text=Marine+Mysteries",
    description: "Uncovering the secrets of the deep blue sea."
  },
  {
    id: 5,
    title: "Tech Tides",
    image: "https://via.placeholder.com/800x400?text=Tech+Tides",
    description: "The cutting-edge technology behind ocean monitoring."
  }
];

const ComicsPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === comicData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? comicData.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-indigo dark:text-aqua">Ocean Comics</h1>
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        {/* Carousel */}
        <div className="relative h-[500px] overflow-hidden">
          {comicData.map((comic, index) => (
            <div 
              key={comic.id}
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={comic.image} 
                alt={comic.title} 
                className="w-full h-[350px] object-cover"
              />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-indigo dark:text-aqua mb-2">{comic.title}</h2>
                <p className="text-gray-700 dark:text-gray-300">{comic.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800/80 rounded-full p-3 text-indigo dark:text-aqua hover:bg-white dark:hover:bg-gray-700 transition-colors"
          aria-label="Previous slide"
        >
          <FaChevronLeft size={24} />
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800/80 rounded-full p-3 text-indigo dark:text-aqua hover:bg-white dark:hover:bg-gray-700 transition-colors"
          aria-label="Next slide"
        >
          <FaChevronRight size={24} />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {comicData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-indigo dark:bg-aqua' : 'bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Comic List */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {comicData.map((comic) => (
          <div 
            key={comic.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => goToSlide(comicData.findIndex(c => c.id === comic.id))}
          >
            <img 
              src={comic.image} 
              alt={comic.title} 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-indigo dark:text-aqua">{comic.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{comic.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComicsPage;