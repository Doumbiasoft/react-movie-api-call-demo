import { useState, useEffect } from "react";

export default function MovePointer() {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [canMove, setCanMove] = useState(true);

  const handleMove = (e: any) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };
  useEffect(() => {
    if (canMove) {
      window.addEventListener("pointermove", handleMove);
    }
    return () => window.removeEventListener("pointermove", handleMove);
  });

  return (
    <div onClick={() => setCanMove(!canMove)} className="container">
      <h1>Click to {canMove ? "Stop Following" : "Follow"} Cursor</h1>
      <div
        style={{
          position: "absolute",
          backgroundColor: "blue",
          borderRadius: "50%",
          opacity: 0.6,
          transform: `translate(${position.x}px, ${position.y}px)`,
          pointerEvents: "none",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
        }}
      />
    </div>
  );
}
