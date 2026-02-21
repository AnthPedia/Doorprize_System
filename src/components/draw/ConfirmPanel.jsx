export default function ConfirmPanel({ confirmWinner, reset }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button className="btn confirm-btn" onClick={confirmWinner}>
        Confirm
      </button>
    </div>
  );
}
