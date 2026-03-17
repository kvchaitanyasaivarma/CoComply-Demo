import { useState, useEffect } from "react";

export function useBoundingRect(id: string, deps: any[] = []) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const updateRect = () => {
      const el = document.getElementById(id);
      if (el) {
        setRect(el.getBoundingClientRect());
      } else {
        setRect(null);
      }
    };

    updateRect();

    window.addEventListener("resize", updateRect);
    window.addEventListener("scroll", updateRect);

    // Some layouts transition using animations, capture that continuously for a bit, then slow down
    const intervalId = setInterval(updateRect, 100);

    return () => {
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect);
      clearInterval(intervalId);
    };
  }, [id, ...deps]);

  return rect;
}
