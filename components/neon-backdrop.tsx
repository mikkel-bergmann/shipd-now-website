"use client";

import { useEffect, useRef } from "react";

// Interpolation factor and parallax offset ported from the sample.
const INTERP = 0.08;
const OFFSET = 0.6;

export function NeonBackdrop() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Track the pointer; the interactive orb eases toward it and the wrapper is
    // nudged by a fraction (OFFSET) of the distance from the viewport center.
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let frame = 0;

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const handleTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) {
        mouseX = t.clientX;
        mouseY = t.clientY;
      }
    };

    const tick = () => {
      currentX += (mouseX - currentX) * INTERP;
      currentY += (mouseY - currentY) * INTERP;
      const xOffset = (currentX - window.innerWidth / 2) * OFFSET;
      const yOffset = (currentY - window.innerHeight / 2) * OFFSET;
      wrapper.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("touchmove", handleTouch, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("touchmove", handleTouch);
    };
  }, []);

  return (
    <div id="ambient-backdrop" aria-hidden>
      <div className="ambient-mask">
        <div className="ambient-container">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-4" />
          <div className="orb orb-5" />
          <div id="interactive-orb-wrapper" ref={wrapperRef}>
            <div className="orb orb-3" />
          </div>
        </div>
      </div>
      <div className="noise-overlay" />
    </div>
  );
}
