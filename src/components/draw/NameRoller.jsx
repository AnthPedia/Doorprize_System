import { useState, useRef } from "react";

export default function NameRoller({ participants, setSelectedName }) {
  const [isRolling, setIsRolling] = useState(false);
  const [isWinner, setIsWinner] = useState(false);
  const [winnerIndex, setWinnerIndex] = useState(null);

  const trackRef = useRef(null);
  const extended = [...participants, ...participants];

  const start = () => {
    const track = trackRef.current;

    track.style.transition = "none";
    track.style.animation = "rollUp 0.5s linear infinite";

    setIsRolling(true);
  };

  const stop = () => {
    const track = trackRef.current;

    const style = window.getComputedStyle(track);
    const matrix = new DOMMatrixReadOnly(style.transform);
    const currentY = matrix.m42;

    track.style.animation = "none";

    const itemHeight = 60;
    const offset = Math.abs(currentY);

    const remainder = offset % itemHeight;
    const adjustment =
      remainder > itemHeight / 2 ? itemHeight - remainder : -remainder;

    const finalY = currentY - adjustment;

    track.style.transition = "transform 0.4s ease-out";
    track.style.transform = `translateY(${finalY}px)`;

    const baseIndex = Math.floor(Math.abs(finalY) / itemHeight);

    const visibleOffset = 2; // 👈 third item (0,1,2)

    const index = (baseIndex + visibleOffset) % participants.length;

    setSelectedName(participants[index]);
    setWinnerIndex(index);
    setIsRolling(false);

    // remove winner effect after 3s
    setTimeout(() => {
      setWinnerIndex(null);
    }, 10000);
  };

  return (
    <div className="slot-wrapper">
      <div className="slot-label">🎉 Name Roller</div>

      <div className="slot-window">
        <div
          ref={trackRef}
          className={`slot-items ${isRolling ? "rolling" : ""}`}
        >
          {extended.map((name, i) => (
            <div
              key={i}
              className={`slot-item ${
                winnerIndex === i % participants.length ? "winner" : ""
              }`}
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      <div>
        <button className="btn start-btn" onClick={start}>
          Start
        </button>
        <button className="btn stop-btn" onClick={stop}>
          Stop
        </button>
      </div>
    </div>
  );
}
