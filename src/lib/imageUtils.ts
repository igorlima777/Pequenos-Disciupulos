/**
 * Client-side utility to resize and compress any base64 image (PNG, JPEG, etc.)
 * using HTML Canvas, preventing Firestore document size limits from being exceeded
 * and improving application network performance.
 */
export function resizeBase64Image(
  base64Str: string,
  maxWidth: number = 192,
  maxHeight: number = 192
): Promise<string> {
  return new Promise((resolve) => {
    // Return immediately if it's not a browser base64 image
    if (!base64Str || typeof window === 'undefined' || !base64Str.startsWith('data:image/')) {
      resolve(base64Str);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = base64Str;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate aspect-ratio adapted dimensions
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(base64Str);
          return;
        }

        // Draw image onto canvas to resize
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to highly-compressed JPEG (usually is 10-50x smaller than raw PNG/base64)
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
        resolve(compressedDataUrl);
      } catch (err) {
        console.warn("[Memory Compress] Error resizing image in canvas, using original size:", err);
        resolve(base64Str);
      }
    };

    img.onerror = (err) => {
      console.warn("[Memory Compress] Error loading image for resizing, using original size:", err);
      resolve(base64Str);
    };
  });
}
