import { CameraWrapper, Video } from './Camera.styles';

interface CameraProps {
  videoRef: any;
}

const Camera = ({ videoRef }: CameraProps) => {
  return (
    <CameraWrapper>
      <Video
        ref={videoRef}
        autoPlay
        muted
        playsInline
      />
    </CameraWrapper>
  );
};

export default Camera;