import { useState } from "react";
import event from "./events";
import ScreenWrapper from "./components/layout/ScreenWrapper";
import EventHeader from "./components/layout/EventHeader";
import RollingStage from "./components/layout/RollingStage";
import NameRoller from "./components/draw/NameRoller";
import PrizeRoller from "./components/draw/PrizeRoller";
import ConfirmPanel from "./components/draw/ConfirmPanel";
import WinnerBoard from "./components/WinnerBoard";
import { useDoorprize } from "./hooks/useDoorprize";
import "./styles/global.css";

function App() {
  const { theme, config } = event;
  const { participants, prizes, winners, setWinners } = useDoorprize(
    event.participants,
    event.prizes,
  );
  const [selectedName, setSelectedName] = useState(null);
  const [prizeInventory, setPrizeInventory] = useState(event.prizes);
  const [selectedPrizeId, setSelectedPrizeId] = useState(null);
  const [modalMessage, setModalMessage] = useState(null);
  const [selectedWinner, setSelectedWinner] = useState(null);
  const [showWinnersModal, setShowWinnersModal] = useState(false);

  const confirmWinner = () => {
    if (!selectedName || !selectedPrizeId) return;

    const alreadyWon = winners.some((w) => w.name === selectedName);

    if (alreadyWon) {
      setModalMessage(`${selectedName} has already won!`);
      return;
    }

    const prize = prizeInventory.find((p) => p.id === selectedPrizeId);

    if (!prize || prize.quantity <= 0) {
      setModalMessage("Prize not available.");
      return;
    }

    setWinners((prev) => [...prev, { name: selectedName, prize: prize.name }]);

    setPrizeInventory((prev) =>
      prev.map((p) =>
        p.id === selectedPrizeId ? { ...p, quantity: p.quantity - 1 } : p,
      ),
    );

    setSelectedName(null);
    setSelectedPrizeId(null);
  };

  const reset = () => {
    setSelectedName(null);
    setSelectedPrizeId(null);
    setWinners([]);
  };
  return (
    <ScreenWrapper theme={theme}>
      <div className="fireworks-background">
        <span className="firework"></span>
        <span className="firework"></span>
        <span className="firework"></span>
        <span className="firework"></span>
        <span className="firework"></span>
      </div>
      <EventHeader
        churchName={config.churchName}
        eventName={config.eventName}
      />
      <RollingStage
        left={
          <NameRoller
            participants={participants}
            setSelectedName={setSelectedName}
          />
        }
        right={
          <PrizeRoller
            prizes={prizeInventory}
            selectedPrizeId={selectedPrizeId}
            setSelectedPrizeId={setSelectedPrizeId}
          />
        }
      />

      <ConfirmPanel confirmWinner={confirmWinner} reset={reset} />

      {winners.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button className="btn" onClick={() => setShowWinnersModal(true)}>
            🏆 View Winners ({winners.length})
          </button>
        </div>
      )}

      {showWinnersModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowWinnersModal(false)}
        >
          <div
            className="winner-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <table className="winner-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Prize</th>
                </tr>
              </thead>
              <tbody>
                {winners.map((winner, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{winner.name}</td>
                    <td>{winner.prize}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="btn" onClick={() => setShowWinnersModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {modalMessage && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">⚠ Notice</div>
            <div className="modal-message">{modalMessage}</div>
            <button className="btn" onClick={() => setModalMessage(null)}>
              OK
            </button>
          </div>
        </div>
      )}
    </ScreenWrapper>
  );
}

export default App;
