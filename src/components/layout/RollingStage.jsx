export default function RollingStage({ left, right }) {
  return (
    <div className="rolling-stage">
      <div className="rolling-half left">{left}</div>
      <div className="rolling-half right">{right}</div>
    </div>
  );
}
