export const createPhotoStrip = async (
  photos: string[]
): Promise<string> => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  const width = 400;
  const photoHeight = 250;
  const gap = 20;
  const padding = 20;

  const height =
    photos.length * (photoHeight + gap) + padding;

  canvas.width = width;
  canvas.height = height;

  if (!context) {
    throw new Error('Canvas context not found');
  }

  context.fillStyle = 'white';
  context.fillRect(0, 0, width, height);

  for (let i = 0; i < photos.length; i++) {
    const image = new Image();

    await new Promise<void>((resolve) => {
      image.onload = () => resolve();
      image.src = photos[i];
    });

    context.drawImage(
      image,
      padding,
      i * (photoHeight + gap) + padding,
      width - padding * 2,
      photoHeight
    );
  }

  return canvas.toDataURL('image/png');
};