import api from './api';

export const albumService = {
  async getAlbums() {
    const response = await api.get('/albums');
    return response.data.albums;
  },

  async getAlbum(id) {
    const response = await api.get(`/albums/${id}`);
    return response.data;
  },

  async createAlbum(albumData) {
    const response = await api.post('/albums', albumData);
    return response.data.album;
  },

  async updateAlbum(id, albumData) {
    const response = await api.put(`/albums/${id}`, albumData);
    return response.data.album;
  },

  async deleteAlbum(id) {
    const response = await api.delete(`/albums/${id}`);
    return response.data;
  },

  async uploadImage(albumId, file, caption) {
    const formData = new FormData();
    formData.append('image', file);
    if (caption) formData.append('caption', caption);

    const response = await api.post(`/images/upload/${albumId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.image;
  },

  async uploadMultipleImages(albumId, files) {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('images', file);
    });

    const response = await api.post(`/images/upload-multiple/${albumId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.images;
  },

  async updateImage(imageId, caption) {
    const response = await api.put(`/images/${imageId}`, { caption });
    return response.data.image;
  },

  async deleteImage(imageId) {
    const response = await api.delete(`/images/${imageId}`);
    return response.data;
  }
};
