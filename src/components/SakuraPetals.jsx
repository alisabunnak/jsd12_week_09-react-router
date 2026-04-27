import { useState, useEffect, useRef } from "react";

function FallingPetal({ x, y, rotation, drift, size }) {
  return (
    <div
      style={{
        position: "fixed",
        left: x,
        top: y,
        width: size,
        height: size,
        pointerEvents: "none",
        zIndex: 999,
        animation: "petalFall 2.5s ease-out forwards",
        "--drift": `${drift}px`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 20 24" style={{ transform: `rotate(${rotation}deg)` }}>
        <ellipse cx="10" cy="12" rx="7" ry="11" fill="#FFB7C5" opacity="0.9"/>
        <ellipse cx="10" cy="12" rx="3" ry="9"  fill="#FFCCD8" opacity="0.6"/>
        <line x1="10" y1="2" x2="10" y2="22" stroke="#FF9AAD" strokeWidth="0.8" opacity="0.5"/>
      </svg>
    </div>
  );
}

export default function SakuraPetals() {
  const [petals, setPetals] = useState([]);
  const counterRef  = useRef(0);
  const throttleRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - throttleRef.current < 40) return;
      throttleRef.current = now;
      if (Math.random() > 0.55) return;

      counterRef.current += 1;
      const id = counterRef.current;

      setPetals((prev) => {
        if (prev.length >= 60) return prev;
        return [...prev, {
          id,
          x: e.clientX + (Math.random() - 0.5) * 24,
          y: e.clientY + (Math.random() - 0.5) * 24,
          rotation: Math.random() * 360,
          drift: (Math.random() - 0.5) * 160,
          size: 14 + Math.random() * 14,
        }];
      });

      setTimeout(() => {
        setPetals((prev) => prev.filter((p) => p.id !== id));
      }, 2600);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {petals.map((petal) => (
        <FallingPetal key={petal.id} {...petal} />
      ))}
    </>
  );
}
