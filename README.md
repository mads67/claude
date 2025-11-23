# 📸 Aplicación de Álbumes de Fotos con Cloudinary

Una aplicación web moderna y elegante para crear, gestionar y compartir álbumes de fotos con múltiples plantillas de visualización. Construida con React, Node.js y Cloudinary.

## ✨ Características

- 🔐 **Autenticación completa** - Registro e inicio de sesión con JWT
- 📤 **Carga de imágenes** - Sube múltiples imágenes con drag & drop
- ☁️ **Integración Cloudinary** - Almacenamiento optimizado en la nube
- 🎨 **5 Plantillas bonitas**:
  - **Cuadrícula** - Diseño uniforme en grid
  - **Mampostería** - Estilo Pinterest con columnas
  - **Polaroid** - Fotos con estilo retro
  - **Carrusel** - Presentación de diapositivas
  - **Revista** - Diseño editorial moderno
- 🎯 **Cambio dinámico** - Alterna entre plantillas en tiempo real
- 📱 **Responsive** - Diseño adaptable a todos los dispositivos
- ⚡ **Interfaz moderna** - Con animaciones y transiciones suaves

## 🚀 Tecnologías

### Backend
- Node.js + Express
- SQLite (base de datos)
- JWT (autenticación)
- Cloudinary SDK
- Multer (manejo de archivos)
- Bcrypt (encriptación)

### Frontend
- React 18
- Vite (build tool)
- TailwindCSS (estilos)
- React Router (navegación)
- Axios (HTTP client)
- React Dropzone (carga de archivos)
- Lucide React (iconos)
- Framer Motion (animaciones)
- React Hot Toast (notificaciones)

## 📋 Requisitos previos

- Node.js 16+ instalado
- Cuenta de Cloudinary (gratuita en [cloudinary.com](https://cloudinary.com))

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd album-upload-app
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crea un archivo `.env` basado en `.env.example`:

```env
PORT=5000
JWT_SECRET=tu_clave_secreta_super_segura_123
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
NODE_ENV=development
```

**Para obtener tus credenciales de Cloudinary:**
1. Regístrate en [cloudinary.com](https://cloudinary.com)
2. Ve a Dashboard → Account Details
3. Copia Cloud Name, API Key y API Secret

### 3. Configurar el Frontend

```bash
cd ../frontend
npm install
```

Opcionalmente, crea un archivo `.env` en el frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🎮 Uso

### Iniciar el Backend

```bash
cd backend
npm run dev
```

El servidor estará disponible en `http://localhost:5000`

### Iniciar el Frontend

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📖 Guía de uso

### 1. Crear una cuenta
- Abre la aplicación en tu navegador
- Haz clic en "Regístrate aquí"
- Completa el formulario con tu información

### 2. Crear un álbum
- Haz clic en "Nuevo Álbum"
- Ingresa un título y descripción (opcional)
- Selecciona una plantilla inicial
- Haz clic en "Crear Álbum"

### 3. Subir imágenes
- Entra a un álbum
- Arrastra y suelta imágenes en la zona de carga
- O haz clic para seleccionar archivos
- Las imágenes se subirán automáticamente a Cloudinary

### 4. Cambiar plantilla
- Dentro de un álbum, haz clic en "Cambiar Plantilla"
- Selecciona una de las 5 plantillas disponibles
- La vista se actualizará inmediatamente

### 5. Gestionar imágenes
- Pasa el cursor sobre una imagen para ver las opciones
- "Ver" - Abre la imagen en tamaño completo
- "Eliminar" - Borra la imagen del álbum y Cloudinary

## 🎨 Plantillas disponibles

### 1. Cuadrícula (Grid)
Diseño clásico en cuadrícula con imágenes del mismo tamaño en un grid uniforme.

### 2. Mampostería (Masonry)
Estilo Pinterest con columnas adaptativas que mantienen las proporciones originales.

### 3. Polaroid
Fotos con marco blanco estilo Polaroid con ligera rotación aleatoria.

### 4. Carrusel (Slider)
Presentación de diapositivas con navegación por flechas y miniaturas.

### 5. Revista (Magazine)
Diseño editorial dinámico que agrupa las imágenes en layouts variados.

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Autenticación JWT con tokens de 7 días
- Validación de datos en backend
- Protección contra inyección SQL
- Límite de tamaño de archivos (10MB)
- Solo imágenes permitidas

## 📁 Estructura del proyecto

```
album-upload-app/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── cloudinary.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── albums.js
│   │   └── images.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── templates/
│   │   │   │   ├── GridTemplate.jsx
│   │   │   │   ├── MasonryTemplate.jsx
│   │   │   │   ├── PolaroidTemplate.jsx
│   │   │   │   ├── SliderTemplate.jsx
│   │   │   │   └── MagazineTemplate.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── CreateAlbumModal.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AlbumView.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   └── albums.js
│   │   ├── utils/
│   │   │   └── AuthContext.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🌐 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/me` - Obtener usuario actual

### Álbumes
- `GET /api/albums` - Obtener todos los álbumes
- `GET /api/albums/:id` - Obtener álbum específico
- `POST /api/albums` - Crear álbum
- `PUT /api/albums/:id` - Actualizar álbum
- `DELETE /api/albums/:id` - Eliminar álbum

### Imágenes
- `POST /api/images/upload/:albumId` - Subir imagen
- `POST /api/images/upload-multiple/:albumId` - Subir múltiples imágenes
- `PUT /api/images/:id` - Actualizar imagen
- `DELETE /api/images/:id` - Eliminar imagen

## 🚀 Producción

### Backend

```bash
cd backend
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

Para desplegar en producción, considera usar:
- **Backend**: Heroku, Railway, Render
- **Frontend**: Vercel, Netlify, Cloudflare Pages
- **Base de datos**: Migrar a PostgreSQL o MySQL para producción

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Creado con ❤️ usando Claude Code

## 🐛 Reportar problemas

Si encuentras algún bug o tienes sugerencias, por favor abre un issue en el repositorio.

## 📞 Soporte

Para preguntas o ayuda, abre un issue en GitHub.

---

**¡Disfruta creando tus álbumes de fotos! 📸✨**
