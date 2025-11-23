import React, { useState } from 'react';
import { X, Grid, Columns, Image, Layout, BookOpen } from 'lucide-react';
import { albumService } from '../services/albums';
import toast from 'react-hot-toast';

const templates = [
  { id: 'grid', name: 'Cuadrícula', icon: Grid, description: 'Diseño en cuadrícula uniforme' },
  { id: 'masonry', name: 'Mampostería', icon: Columns, description: 'Diseño tipo Pinterest' },
  { id: 'polaroid', name: 'Polaroid', icon: Image, description: 'Estilo fotos Polaroid' },
  { id: 'slider', name: 'Carrusel', icon: Layout, description: 'Presentación de diapositivas' },
  { id: 'magazine', name: 'Revista', icon: BookOpen, description: 'Diseño tipo revista' },
];

const CreateAlbumModal = ({ onClose, onAlbumCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [template, setTemplate] = useState('grid');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await albumService.createAlbum({ title, description, template });
      toast.success('Álbum creado exitosamente');
      onAlbumCreated();
    } catch (error) {
      toast.error('Error al crear álbum');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold gradient-text">Crear Nuevo Álbum</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título del álbum
            </label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="Mi álbum de vacaciones"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción (opcional)
            </label>
            <textarea
              className="input-field resize-none"
              rows="3"
              placeholder="Describe tu álbum..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Elige una plantilla
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {templates.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemplate(t.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      template === t.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        template === t.id ? 'bg-purple-600' : 'bg-gray-200'
                      }`}>
                        <Icon className={`h-5 w-5 ${
                          template === t.id ? 'text-white' : 'text-gray-600'
                        }`} />
                      </div>
                      <div>
                        <h4 className={`font-semibold ${
                          template === t.id ? 'text-purple-600' : 'text-gray-900'
                        }`}>
                          {t.name}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">{t.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creando...' : 'Crear Álbum'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAlbumModal;
