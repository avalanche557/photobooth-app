import { downloadImage } from '../../utils/downloadImage';

interface PhotoStripProps {
  image: string;
}

const PhotoStrip = ({ image }: PhotoStripProps) => {
  if (!image) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <img
        src={image}
        alt='Photo Strip'
        style={{
          width: '300px',
          borderRadius: '12px',
        }}
      />

      <button
        onClick={() => downloadImage(image)}
        style={{
          padding: '12px 20px',
          borderRadius: '10px',
          border: 'none',
          fontWeight: 'bold',
        }}
      >
        Download Strip
      </button>
    </div>
  );
};

export default PhotoStrip;