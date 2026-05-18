import { useState } from 'react';

export const useCountdown = () => {
  const [countdown, setCountdown] = useState<number | null>(null);

  const startCountdown = (seconds: number) => {
    return new Promise<void>((resolve) => {
      let current = seconds;

      setCountdown(current);

      const interval = setInterval(() => {
        current -= 1;

        if (current <= 0) {
          clearInterval(interval);
          setCountdown(null);
          resolve();
        } else {
          setCountdown(current);
        }
      }, 1000);
    });
  };

  return {
    countdown,
    startCountdown,
  };
};