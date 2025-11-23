import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { albumService } from '../services/albums';
import { ArrowLeft, Upload, Grid, Columns, Image as ImageIcon, Layout, BookOpen, Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';
import GridTemplate from '../components/templates/GridTemplate';
import MasonryTemplate from '../components/templates/MasonryTemplate';
import PolaroidTemplate from '../components/templates/PolaroidTemplate';
import SliderTemplate from '../components/templates/SliderTemplate';
import MagazineTemplate from '../components/templates/MagazineTemplate';

const templates = [
  { id: 'grid', name: 'Cuadrícula', icon: Grid },
  { id: 'masonry', name: 'Mampostería', icon: Columns },
  { id: 'polaroid', name: 'Polaroid', icon: ImageIcon },
  { id: 'slider', name: 'Carrusel', icon: Layout },
  { id: 'magazine', name: 'Revista', icon: BookOpen },
];

const AlbumView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [album, setAlbum] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    loadAlbum();
  }, [id]);

  const loadAlbum = async () => {
    try {
      const data = await albumService.getAlbum(id);
      setAlbum(data.album);
      setImages(data.images);
    } catch (error) {
      toast.error('Error al cargar álbum');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;

    setUploading(true);
    try {
      const uploadedImages = await albumService.uploadMultipleImages(id, acceptedFiles);
      setImages([...images, ...uploadedImages]);
      toast.success(`${acceptedFiles.length} imagen(es) subida(s) exitosamente`);
    } catch (error) {
      toast.error('Error al subir imágenes');
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: true
  });

  const handleTemplateChange = async (templateId) => {
    try {
      const updatedAlbum = await albumService.updateAlbum(id, {
        ...album,
        template: templateId
      });
      setAlbum(updatedAlbum);
      toast.success('Plantilla actualizada');
      setShowSettings(false);
    } catch (error) {
      toast.error('Error al cambiar plantilla');
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!confirm('¿Eliminar esta imagen?')) return;

    try {
      await albumService.deleteImage(imageId);
      setImages(images.filter(img => img.id !== imageId));
      toast.success('Imagen eliminada');
    } catch (error) {
      toast.error('Error al eliminar imagen');
    }
  };

  const renderTemplate = () => {
    const props = { images, onDeleteImage: handleDeleteImage };

    switch (album?.template) {
      case 'masonry':
        return <MasonryTemplate {...props} />;
      case 'polaroid':
        return <PolaroidTemplate {...props} />;
      case 'slider':
        return <SliderTemplate {...props} />;
      case 'magazine':
        return <MagazineTemplate {...props} />;
      default:
        return <GridTemplate {...props} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{album?.title}</h1>
                {album?.description && (
                  <p className="text-sm text-gray-500">{album.description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="btn-secondary flex items-center gap-2"
              >
                <Settings className="h-4 w-4" />
                Cambiar Plantilla
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Selector de plantilla */}
      {showSettings && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-3">Selecciona una plantilla</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {templates.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => handleTemplateChange(t.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      album?.template === t.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <Icon className={`h-6 w-6 mx-auto mb-2 ${
                      album?.template === t.id ? 'text-purple-600' : 'text-gray-600'
                    }`} />
                    <p className={`text-sm font-medium ${
                      album?.template === t.id ? 'text-purple-600' : 'text-gray-700'
                    }`}>
                      {t.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Zona de carga */}
        <div
          {...getRootProps()}
          className={`card p-8 mb-8 cursor-pointer border-2 border-dashed transition-all ${
            isDragActive
              ? 'border-purple-600 bg-purple-50'
              : 'border-gray-300 hover:border-purple-400'
          }`}
        >
          <input {...getInputProps()} />
          <div className="text-center">
            <Upload className={`h-12 w-12 mx-auto mb-4 ${
              isDragActive ? 'text-purple-600' : 'text-gray-400'
            }`} />
            {uploading ? (
              <p className="text-lg font-semibold text-purple-600">Subiendo imágenes...</p>
            ) : isDragActive ? (
              <p className="text-lg font-semibold text-purple-600">Suelta las imágenes aquí</p>
            ) : (
              <>
                <p className="text-lg font-semibold text-gray-700 mb-2">
                  Arrastra imágenes aquí o haz clic para seleccionar
                </p>
                <p className="text-sm text-gray-500">
                  Soporta JPG, PNG, GIF, WebP
                </p>
              </>
            )}
          </div>
        </div>

        {/* Galería con plantilla seleccionada */}
        {images.length === 0 ? (
          <div className="text-center py-16">
            <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No hay imágenes en este álbum
            </h3>
            <p className="text-gray-500">
              Comienza subiendo tus primeras fotos
            </p>
          </div>
        ) : (
          renderTemplate()
        )}
      </div>
    </div>
  );
};

export default AlbumView;
