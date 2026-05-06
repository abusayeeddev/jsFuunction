import React, { useEffect, useRef, useState } from "react";

const CountUp = ({ end = 100, speed = 100 , className }) => {
  const [start, setStart] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if(entries[0].isIntersecting){
        setStart(true);
        observer.disconnect();
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= end) {
          clearInterval(interval);
          return end;
        }
        return prev + 1;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [end, speed]);

  return (
    <div ref={ref} className={`${className}`}>
      <span>{count}</span>
    </div>
  );
};

export default CountUp;
