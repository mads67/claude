import React from 'react';
import { Trash2, ZoomIn } from 'lucide-react';

const PolaroidTemplate = ({ images, onDeleteImage }) => {
  const rotations = ['rotate-2', '-rotate-2', 'rotate-1', '-rotate-1', 'rotate-3', '-rotate-3'];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 p-8">
      {images.map((image, index) => (
        <div
          key={image.id}
          className={`group ${rotations[index % rotations.length]} hover:rotate-0 transition-all duration-300 hover:scale-110 hover:z-10`}
        >
          <div className="bg-white p-4 pb-16 shadow-2xl rounded-sm relative">
            <div className="aspect-square overflow-hidden bg-gray-100">
              <img
                src={image.url}
                alt={image.caption || 'Imagen'}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Texto tipo Polaroid */}
            <div className="absolute bottom-4 left-4 right-4">
              {image.caption ? (
                <p className="text-center text-gray-700 font-handwriting text-sm line-clamp-2">
                  {image.caption}
                </p>
              ) : (
                <p className="text-center text-gray-400 text-xs italic">Sin descripción</p>
              )}
            </div>

            {/* Overlay con acciones */}
            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 rounded-sm">
              <button
                onClick={() => window.open(image.url, '_blank')}
                className="bg-white hover:bg-gray-100 text-gray-900 py-2 px-4 rounded-lg flex items-center gap-2 text-sm font-medium transition transform hover:scale-110"
              >
                <ZoomIn className="h-4 w-4" />
                Ver
              </button>
              <button
                onClick={() => onDeleteImage(image.id)}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg flex items-center gap-2 text-sm font-medium transition transform hover:scale-110"
              >
                <Trash2 className="h-4 w-4" />
                Eliminar
              </button>
            </div>
          </div>

          {/* Sombra adicional para efecto 3D */}
          <div className="absolute inset-0 bg-gray-900/10 -z-10 translate-y-2 blur-sm rounded-sm"></div>
        </div>
      ))}
    </div>
  );
};

export default PolaroidTemplate;
