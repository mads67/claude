import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Trash2, ZoomIn } from 'lucide-react';

const SliderTemplate = ({ images, onDeleteImage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToImage = (index) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Imagen principal */}
      <div className="relative aspect-video bg-gray-900 rounded-2xl overflow-hidden shadow-2xl mb-6">
        <img
          src={currentImage.url}
          alt={currentImage.caption || 'Imagen'}
          className="w-full h-full object-contain"
        />

        {/* Controles de navegación */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg transition transform hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg transition transform hover:scale-110"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {/* Contador */}
        <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Acciones */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
          <button
            onClick={() => window.open(currentImage.url, '_blank')}
            className="bg-white/90 hover:bg-white text-gray-900 py-2 px-4 rounded-lg flex items-center gap-2 text-sm font-medium transition transform hover:scale-110"
          >
            <ZoomIn className="h-4 w-4" />
            Ver completa
          </button>
          <button
            onClick={() => {
              onDeleteImage(currentImage.id);
              if (currentIndex >= images.length - 1) {
                setCurrentIndex(Math.max(0, currentIndex - 1));
              }
            }}
            className="bg-red-500/90 hover:bg-red-600 text-white py-2 px-4 rounded-lg flex items-center gap-2 text-sm font-medium transition transform hover:scale-110"
          >
            <Trash2 className="h-4 w-4" />
            Eliminar
          </button>
        </div>
      </div>

      {/* Caption */}
      {currentImage.caption && (
        <div className="text-center mb-6">
          <p className="text-lg text-gray-700">{currentImage.caption}</p>
        </div>
      )}

      {/* Miniaturas */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-4 px-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToImage(index)}
              className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-4 transition-all ${
                index === currentIndex
                  ? 'border-purple-600 scale-110 shadow-lg'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={image.thumbnail_url || image.url}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SliderTemplate;
