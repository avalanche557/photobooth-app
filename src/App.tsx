import { useState } from 'react';
import styled from 'styled-components';
import Camera from './components/camera/Camera';
import Countdown from './components/Countdown/Countdown';
import PhotoStrip from './components/PhotoStrip/PhotoStrip';
import {
  COUNTDOWN_SECONDS,
  PHOTO_COUNT,
  PHOTO_INTERVAL,
} from './constants/photobooth';
import { useCamera } from './hooks/useCamera';
import { useCountdown } from './hooks/useCountdown';
import { createPhotoStrip } from './utils/createPhotoStrip';
import { delay } from './utils/delay';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
`;

const Button = styled.button`
  padding: 14px 24px;
  border: none;
  border-radius: 12px;
  background: white;
  color: black;
  font-size: 16px;
  font-weight: bold;
`;

function App() {
  const { videoRef, canvasRef, capturePhoto } = useCamera();

  const { countdown, startCountdown } = useCountdown();

  const [photos, setPhotos] = useState<string[]>([]);

  const [finalStrip, setFinalStrip] =
    useState<string>('');

  const [isCapturing, setIsCapturing] =
    useState(false);

  const startPhotoSession = async () => {
    setIsCapturing(true);
    setPhotos([]);
    setFinalStrip('');

    const capturedPhotos: string[] = [];

    for (let i = 0; i < PHOTO_COUNT; i++) {
      await startCountdown(COUNTDOWN_SECONDS);

      const image = capturePhoto();

      if (image) {
        capturedPhotos.push(image);
        setPhotos([...capturedPhotos]);
      }

      await delay(PHOTO_INTERVAL);
    }

    const strip = await createPhotoStrip(capturedPhotos);

    setFinalStrip(strip);

    setIsCapturing(false);
  };

  return (
    <Container>
      <h1>Photo Booth</h1>

      <Camera videoRef={videoRef} />

      <canvas
        ref={canvasRef}
        style={{ display: 'none' }}
      />

      <Countdown value={countdown} />

      <Button
        onClick={startPhotoSession}
        disabled={isCapturing}
      >{isCapturing
          ? 'Capturing...'
          : 'Start Photo Session'}
      </Button>

      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Captured ${index}`}
            width='120'
            style={{ borderRadius: '8px' }}
          />
        ))}
      </div>

      <PhotoStrip image={finalStrip} />
    </Container>
  );
}

export default App;