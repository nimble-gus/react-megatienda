import React, { useState } from 'react';
import { uploadImageToCloudinary } from './services/cloudinaryService';

export default function TestUpload() {
  const [imageUrl, setImageUrl] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await uploadImageToCloudinary(file);
    setImageUrl(url);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Prueba de subida a Cloudinary</h2>
      <input type="file" onChange={handleUpload} />
      {imageUrl && (
        <div>
          <p>Imagen subida:</p>
          <img src={imageUrl} alt="preview" style={{ width: 200 }} />
        </div>
      )}
    </div>
  );
}
