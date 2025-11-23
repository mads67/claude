import express from 'express';
import { body, validationResult } from 'express-validator';
import { db } from '../config/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Obtener todos los álbumes del usuario
router.get('/', async (req, res) => {
  try {
    const albums = await db.allAsync(
      `SELECT a.*, COUNT(i.id) as image_count
       FROM albums a
       LEFT JOIN images i ON a.id = i.album_id
       WHERE a.user_id = ?
       GROUP BY a.id
       ORDER BY a.created_at DESC`,
      [req.userId]
    );

    res.json({ albums });
  } catch (error) {
    console.error('Error al obtener álbumes:', error);
    res.status(500).json({ error: 'Error al obtener álbumes' });
  }
});

// Obtener un álbum específico con sus imágenes
router.get('/:id', async (req, res) => {
  try {
    const album = await db.getAsync(
      'SELECT * FROM albums WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (!album) {
      return res.status(404).json({ error: 'Álbum no encontrado' });
    }

    const images = await db.allAsync(
      'SELECT * FROM images WHERE album_id = ? ORDER BY position, created_at',
      [req.params.id]
    );

    res.json({ album, images });
  } catch (error) {
    console.error('Error al obtener álbum:', error);
    res.status(500).json({ error: 'Error al obtener álbum' });
  }
});

// Crear nuevo álbum
router.post('/',
  body('title').trim().notEmpty(),
  body('template').optional().isIn(['grid', 'masonry', 'polaroid', 'slider', 'magazine']),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, template } = req.body;

      const result = await db.runAsync(
        'INSERT INTO albums (user_id, title, description, template) VALUES (?, ?, ?, ?)',
        [req.userId, title, description || '', template || 'grid']
      );

      const album = await db.getAsync(
        'SELECT * FROM albums WHERE id = ?',
        [result.lastID]
      );

      res.status(201).json({ message: 'Álbum creado exitosamente', album });
    } catch (error) {
      console.error('Error al crear álbum:', error);
      res.status(500).json({ error: 'Error al crear álbum' });
    }
  }
);

// Actualizar álbum
router.put('/:id',
  body('title').optional().trim().notEmpty(),
  body('template').optional().isIn(['grid', 'masonry', 'polaroid', 'slider', 'magazine']),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, description, template } = req.body;

      // Verificar que el álbum pertenece al usuario
      const album = await db.getAsync(
        'SELECT * FROM albums WHERE id = ? AND user_id = ?',
        [req.params.id, req.userId]
      );

      if (!album) {
        return res.status(404).json({ error: 'Álbum no encontrado' });
      }

      await db.runAsync(
        'UPDATE albums SET title = ?, description = ?, template = ? WHERE id = ?',
        [title || album.title, description !== undefined ? description : album.description, template || album.template, req.params.id]
      );

      const updatedAlbum = await db.getAsync(
        'SELECT * FROM albums WHERE id = ?',
        [req.params.id]
      );

      res.json({ message: 'Álbum actualizado exitosamente', album: updatedAlbum });
    } catch (error) {
      console.error('Error al actualizar álbum:', error);
      res.status(500).json({ error: 'Error al actualizar álbum' });
    }
  }
);

// Eliminar álbum
router.delete('/:id', async (req, res) => {
  try {
    const album = await db.getAsync(
      'SELECT * FROM albums WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (!album) {
      return res.status(404).json({ error: 'Álbum no encontrado' });
    }

    await db.runAsync('DELETE FROM albums WHERE id = ?', [req.params.id]);

    res.json({ message: 'Álbum eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar álbum:', error);
    res.status(500).json({ error: 'Error al eliminar álbum' });
  }
});

export default router;
