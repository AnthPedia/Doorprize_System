import { useState } from "react";

export default function PrizeRoller({
  prizes,
  selectedPrizeId,
  setSelectedPrizeId,
}) {
  const [isSpinning, setIsSpinning] = useState(false);
  const selectedPrize = prizes.find((p) => p.id === selectedPrizeId);

  const displayItems = selectedPrize
    ? Array(10).fill(selectedPrize.name)
    : prizes.map((p) => p.name);

  const handleStart = () => {
    if (!selectedPrizeId) return;
    setIsSpinning(true);
  };

  const handleStop = () => {
    if (!selectedPrize) return;

    setIsSpinning(false);
    setSelectedPrizeId(selectedPrize.id);
  };

  return (
    <div className="slot-wrapper">
      <div className="slot-label">🎁 Prize Roller</div>

      <div className="prize-selector">
        {prizes.map((p) => (
          <button
            key={p.id}
            className={`prize-card ${selectedPrizeId === p.id ? "active" : ""}`}
            disabled={p.quantity === 0}
            onClick={() => setSelectedPrizeId(p.id)}
          >
            <div className="prize-name">{p.name}</div>
            <div className="prize-qty">🎁 {p.quantity}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
