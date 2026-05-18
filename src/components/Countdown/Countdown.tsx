interface CountdownProps {
  value: number | null;
}

const Countdown = ({ value }: CountdownProps) => {
  if (value === null) return null;

  return (
    <h1 style={{ fontSize: '72px', marginTop: '20px' }}>
      {value}
    </h1>
  );
};

export default Countdown;