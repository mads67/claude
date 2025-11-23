import express from 'express';
import multer from 'multer';
import { body, validationResult } from 'express-validator';
import cloudinary from '../config/cloudinary.js';
import { db } from '../config/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Configurar multer para manejar archivos en memoria
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB máximo
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen'));
    }
  }
});

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Subir imagen a un álbum
router.post('/upload/:albumId', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se proporcionó ninguna imagen' });
    }

    // Verificar que el álbum existe y pertenece al usuario
    const album = await db.getAsync(
      'SELECT * FROM albums WHERE id = ? AND user_id = ?',
      [req.params.albumId, req.userId]
    );

    if (!album) {
      return res.status(404).json({ error: 'Álbum no encontrado' });
    }

    // Subir imagen a Cloudinary
    const uploadPromise = new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `albums/${req.params.albumId}`,
          transformation: [
            { quality: 'auto', fetch_format: 'auto' }
          ]
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      uploadStream.end(req.file.buffer);
    });

    const cloudinaryResult = await uploadPromise;

    // Guardar información de la imagen en la base de datos
    const result = await db.runAsync(
      'INSERT INTO images (album_id, cloudinary_id, url, thumbnail_url, caption) VALUES (?, ?, ?, ?, ?)',
      [
        req.params.albumId,
        cloudinaryResult.public_id,
        cloudinaryResult.secure_url,
        cloudinaryResult.secure_url.replace('/upload/', '/upload/w_300,h_300,c_fill/'),
        req.body.caption || ''
      ]
    );

    const image = await db.getAsync(
      'SELECT * FROM images WHERE id = ?',
      [result.lastID]
    );

    res.status(201).json({
      message: 'Imagen subida exitosamente',
      image
    });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    res.status(500).json({ error: 'Error al subir imagen' });
  }
});

// Subir múltiples imágenes
router.post('/upload-multiple/:albumId', upload.array('images', 20), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No se proporcionaron imágenes' });
    }

    // Verificar que el álbum existe y pertenece al usuario
    const album = await db.getAsync(
      'SELECT * FROM albums WHERE id = ? AND user_id = ?',
      [req.params.albumId, req.userId]
    );

    if (!album) {
      return res.status(404).json({ error: 'Álbum no encontrado' });
    }

    const uploadedImages = [];

    // Subir cada imagen
    for (const file of req.files) {
      const uploadPromise = new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: `albums/${req.params.albumId}`,
            transformation: [
              { quality: 'auto', fetch_format: 'auto' }
            ]
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        uploadStream.end(file.buffer);
      });

      const cloudinaryResult = await uploadPromise;

      const result = await db.runAsync(
        'INSERT INTO images (album_id, cloudinary_id, url, thumbnail_url) VALUES (?, ?, ?, ?)',
        [
          req.params.albumId,
          cloudinaryResult.public_id,
          cloudinaryResult.secure_url,
          cloudinaryResult.secure_url.replace('/upload/', '/upload/w_300,h_300,c_fill/')
        ]
      );

      const image = await db.getAsync(
        'SELECT * FROM images WHERE id = ?',
        [result.lastID]
      );

      uploadedImages.push(image);
    }

    res.status(201).json({
      message: `${uploadedImages.length} imágenes subidas exitosamente`,
      images: uploadedImages
    });
  } catch (error) {
    console.error('Error al subir imágenes:', error);
    res.status(500).json({ error: 'Error al subir imágenes' });
  }
});

// Actualizar imagen (caption)
router.put('/:id',
  body('caption').optional().trim(),
  async (req, res) => {
    try {
      const { caption } = req.body;

      // Verificar que la imagen pertenece a un álbum del usuario
      const image = await db.getAsync(
        `SELECT i.* FROM images i
         JOIN albums a ON i.album_id = a.id
         WHERE i.id = ? AND a.user_id = ?`,
        [req.params.id, req.userId]
      );

      if (!image) {
        return res.status(404).json({ error: 'Imagen no encontrada' });
      }

      await db.runAsync(
        'UPDATE images SET caption = ? WHERE id = ?',
        [caption || '', req.params.id]
      );

      const updatedImage = await db.getAsync(
        'SELECT * FROM images WHERE id = ?',
        [req.params.id]
      );

      res.json({ message: 'Imagen actualizada exitosamente', image: updatedImage });
    } catch (error) {
      console.error('Error al actualizar imagen:', error);
      res.status(500).json({ error: 'Error al actualizar imagen' });
    }
  }
);

// Eliminar imagen
router.delete('/:id', async (req, res) => {
  try {
    // Verificar que la imagen pertenece a un álbum del usuario
    const image = await db.getAsync(
      `SELECT i.* FROM images i
       JOIN albums a ON i.album_id = a.id
       WHERE i.id = ? AND a.user_id = ?`,
      [req.params.id, req.userId]
    );

    if (!image) {
      return res.status(404).json({ error: 'Imagen no encontrada' });
    }

    // Eliminar de Cloudinary
    await cloudinary.uploader.destroy(image.cloudinary_id);

    // Eliminar de la base de datos
    await db.runAsync('DELETE FROM images WHERE id = ?', [req.params.id]);

    res.json({ message: 'Imagen eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar imagen:', error);
    res.status(500).json({ error: 'Error al eliminar imagen' });
  }
});

export default router;
