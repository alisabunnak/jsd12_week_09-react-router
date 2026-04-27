function SakuraFlower() {
  return (
    <svg width="420" height="420" viewBox="0 0 140 140">
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <g key={i} transform={`rotate(${deg}, 70, 70)`}>
          <ellipse cx="70" cy="30" rx="16" ry="30" fill="#FFB7C5" stroke="#FF8FAB" strokeWidth="1.5"/>
          <ellipse cx="70" cy="30" rx="7" ry="24" fill="#FFCCD8" opacity="0.5"/>
          <line x1="70" y1="10" x2="70" y2="55" stroke="#FF8FAB" strokeWidth="0.8" opacity="0.5"/>
        </g>
      ))}
      <circle cx="70" cy="70" r="15" fill="#FFE8EE" stroke="#FF8FAB" strokeWidth="2"/>
      <circle cx="70" cy="70" r="7"  fill="#FFCC00"/>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <g key={i} transform={`rotate(${deg}, 70, 70)`}>
          <line x1="70" y1="57" x2="70" y2="50" stroke="#CC9900" strokeWidth="1.5"/>
          <circle cx="70" cy="49" r="2.5" fill="#FFEE55"/>
        </g>
      ))}
    </svg>
  );
}

export default function SakuraScene() {
  return (
    <div style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      marginLeft: "-210px",
      marginTop: "-210px",
      pointerEvents: "none",
      zIndex: 40,
      filter: "drop-shadow(0 0 14px rgba(255, 140, 170, 0.6))",
    }}>
      <div style={{ animation: "sakuraSpin 8s linear infinite" }}>
        <SakuraFlower />
      </div>
    </div>
  );
}
