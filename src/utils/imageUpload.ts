import { uploadImage } from './api';

export async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result as string);
      img.onload = () => {
        const maxDim = 1400;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export async function resolveImageFileSrc(
  file: File,
  useCloud: boolean,
  onNotify?: (message: string, isError?: boolean) => void
): Promise<string> {
  if (useCloud) {
    try {
      const uploaded = await uploadImage(file);
      onNotify?.('Imagen subida a Cloudinary.');
      return uploaded.url;
    } catch {
      onNotify?.('Nube no disponible; imagen cargada localmente.');
      return compressImageToDataUrl(file);
    }
  }
  return compressImageToDataUrl(file);
}
