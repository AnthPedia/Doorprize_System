export default function WinnerBoard({ winners, onSelectWinner }) {
  return (
    <div className="winner-board">
      <h2>🏆 Winners</h2>

      {winners.map((winner, index) => (
        <div
          key={index}
          className="winner-card"
          onClick={() => onSelectWinner(winner)}
        >
          {winner.name}
        </div>
      ))}
    </div>
  );
}
