import React from 'react';
import { Trash2, ZoomIn } from 'lucide-react';

const MasonryTemplate = ({ images, onDeleteImage }) => {
  // Distribuir imágenes en columnas
  const columns = 4;
  const imageColumns = Array.from({ length: columns }, () => []);

  images.forEach((image, index) => {
    imageColumns[index % columns].push(image);
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {imageColumns.map((column, columnIndex) => (
        <div key={columnIndex} className="space-y-6">
          {column.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={image.url}
                alt={image.caption || 'Imagen'}
                className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay con acciones */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  {image.caption && (
                    <p className="text-white text-sm mb-3 line-clamp-2">{image.caption}</p>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => window.open(image.url, '_blank')}
                      className="flex-1 bg-white/90 hover:bg-white text-gray-900 py-2 px-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition"
                    >
                      <ZoomIn className="h-4 w-4" />
                      Ver
                    </button>
                    <button
                      onClick={() => onDeleteImage(image.id)}
                      className="bg-red-500/90 hover:bg-red-600 text-white py-2 px-3 rounded-lg transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MasonryTemplate;
