// The API's express.json() only accepts requests up to 100kb, and most photos are
// bigger than that, so they are resized in the browser before being sent.
const MAX_LENGTH = 90000;

// Turns an image file into a small JPEG data URL, which Cloudinary can upload.
// Throws if the file isn't an image the browser can read.
export const shrinkImage = async (file) => {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  let size = 600;
  let dataUrl;

  // Try smaller and smaller sizes until the result fits
  do {
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    // JPEG has no transparency, so give see-through images a white background
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    size -= 100;
  } while (dataUrl.length > MAX_LENGTH && size >= 100);

  bitmap.close();
  return dataUrl;
};
