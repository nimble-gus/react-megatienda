export const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);

    console.log("Cloud Name:", process.env.REACT_APP_CLOUDINARY_CLOUD_NAME);
    console.log("Upload Preset:", process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);


    const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
            method: 'POST',
            body: formData
        }
    );

    if (!res.ok) {
        throw new Error(`Error en la subida: ${res.statusText}`);
    }

    const data = await res.json();
    return data.secure_url;
};