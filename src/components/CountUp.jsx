import { useEffect, useRef, useState } from 'react';

export default function CountUp({ end, duration = 1, decimals = 0 }) {
  const [current, setCurrent] = useState(0);
  const raf = useRef(null);
  const startTime = useRef(null);
  const startVal = useRef(0);

  useEffect(() => {
    startVal.current = current;
    startTime.current = null;
    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / (duration * 1000), 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.floor(startVal.current + (end - startVal.current) * eased));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [end]); // eslint-disable-line react-hooks/exhaustive-deps

  return <>{current.toLocaleString('en-IN')}</>;
}
