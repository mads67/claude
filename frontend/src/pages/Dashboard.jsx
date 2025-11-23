import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { albumService } from '../services/albums';
import { Plus, Image as ImageIcon, Trash2, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import CreateAlbumModal from '../components/CreateAlbumModal';

const Dashboard = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    loadAlbums();
  }, []);

  const loadAlbums = async () => {
    try {
      const data = await albumService.getAlbums();
      setAlbums(data);
    } catch (error) {
      toast.error('Error al cargar álbumes');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAlbum = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm('¿Estás seguro de eliminar este álbum?')) return;

    try {
      await albumService.deleteAlbum(id);
      toast.success('Álbum eliminado');
      loadAlbums();
    } catch (error) {
      toast.error('Error al eliminar álbum');
    }
  };

  const handleAlbumCreated = () => {
    setShowCreateModal(false);
    loadAlbums();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text">Mis Álbumes</h1>
          <p className="text-gray-600 mt-2">Gestiona tus colecciones de fotos</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Nuevo Álbum
        </button>
      </div>

      {/* Álbumes Grid */}
      {albums.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-4">
            <ImageIcon className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No tienes álbumes aún
          </h3>
          <p className="text-gray-500 mb-6">
            Crea tu primer álbum para comenzar a subir fotos
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Crear Álbum
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <Link
              key={album.id}
              to={`/album/${album.id}`}
              className="card overflow-hidden group transform hover:scale-105 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-indigo-400 relative overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-white opacity-50 group-hover:opacity-70 transition-all" />
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-white bg-opacity-90 rounded-full text-xs font-semibold text-gray-700 flex items-center gap-1">
                    <ImageIcon className="h-3 w-3" />
                    {album.image_count || 0}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition">
                  {album.title}
                </h3>
                {album.description && (
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {album.description}
                  </p>
                )}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(album.created_at).toLocaleDateString('es-ES')}
                  </span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                    {album.template}
                  </span>
                </div>

                <button
                  onClick={(e) => handleDeleteAlbum(album.id, e)}
                  className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="h-4 w-4" />
                  Eliminar
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Modal de crear álbum */}
      {showCreateModal && (
        <CreateAlbumModal
          onClose={() => setShowCreateModal(false)}
          onAlbumCreated={handleAlbumCreated}
        />
      )}
    </div>
  );
};

export default Dashboard;
