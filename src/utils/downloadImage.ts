export const downloadImage = (
  imageUrl: string,
  fileName = 'photobooth-strip.png'
) => {
  const link = document.createElement('a');

  link.href = imageUrl;
  link.download = fileName;

  link.click();
};