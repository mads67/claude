import React from 'react';
import { Trash2, ZoomIn } from 'lucide-react';

const MagazineTemplate = ({ images, onDeleteImage }) => {
  // Crear grupos de imágenes para el diseño tipo revista
  const imageGroups = [];
  for (let i = 0; i < images.length; i += 4) {
    imageGroups.push(images.slice(i, i + 4));
  }

  return (
    <div className="space-y-8">
      {imageGroups.map((group, groupIndex) => (
        <div key={groupIndex}>
          {group.length === 1 && (
            // 1 imagen - Full width
            <ImageCard image={group[0]} onDelete={onDeleteImage} className="aspect-[21/9]" />
          )}

          {group.length === 2 && (
            // 2 imágenes - Lado a lado
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageCard image={group[0]} onDelete={onDeleteImage} className="aspect-[4/3]" />
              <ImageCard image={group[1]} onDelete={onDeleteImage} className="aspect-[4/3]" />
            </div>
          )}

          {group.length === 3 && (
            // 3 imágenes - Una grande + 2 pequeñas
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageCard image={group[0]} onDelete={onDeleteImage} className="aspect-[3/4] md:row-span-2" />
              <div className="space-y-6">
                <ImageCard image={group[1]} onDelete={onDeleteImage} className="aspect-video" />
                <ImageCard image={group[2]} onDelete={onDeleteImage} className="aspect-video" />
              </div>
            </div>
          )}

          {group.length >= 4 && (
            // 4 imágenes - Grid 2x2
            <div className="grid grid-cols-2 gap-6">
              <ImageCard image={group[0]} onDelete={onDeleteImage} className="aspect-square" />
              <ImageCard image={group[1]} onDelete={onDeleteImage} className="aspect-square" />
              <ImageCard image={group[2]} onDelete={onDeleteImage} className="aspect-square" />
              <ImageCard image={group[3]} onDelete={onDeleteImage} className="aspect-square" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const ImageCard = ({ image, onDelete, className }) => {
  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${className}`}>
      <img
        src={image.url}
        alt={image.caption || 'Imagen'}
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
      />

      {/* Overlay con acciones */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Caption */}
        {image.caption && (
          <div className="absolute top-0 left-0 right-0 p-6">
            <p className="text-white text-lg font-semibold drop-shadow-lg">{image.caption}</p>
          </div>
        )}

        {/* Acciones */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex gap-3">
            <button
              onClick={() => window.open(image.url, '_blank')}
              className="flex-1 bg-white/95 hover:bg-white text-gray-900 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-medium transition transform hover:scale-105"
            >
              <ZoomIn className="h-5 w-5" />
              Ver completa
            </button>
            <button
              onClick={() => onDelete(image.id)}
              className="bg-red-500/95 hover:bg-red-600 text-white py-3 px-4 rounded-xl transition transform hover:scale-105"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Borde decorativo */}
      <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/20 transition-colors duration-300 rounded-2xl pointer-events-none"></div>
    </div>
  );
};

export default MagazineTemplate;
