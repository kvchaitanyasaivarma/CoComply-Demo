"use client";

import { useEffect, useState } from "react";

export function AnimatedCounter({ from, to }: { from: number; to: number }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;
    const duration = 1000;
    const incrementTime = (duration / (to - from)) || 50;
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === to) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [from, to]);

  return <span>{count}</span>;
}
