import { useEffect, useState } from "react";
import horse from "../../assets/Horse.webp";

export default function EventHeader({ churchName, eventName }) {
  const [fireworks, setFireworks] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      const x = Math.random() * 80 + 10;
      const y = Math.random() * 40 + 10;

      setFireworks((prev) => [...prev, { id, x, y }]);

      setTimeout(() => {
        setFireworks((prev) => prev.filter((f) => f.id !== id));
      }, 1500);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="header-row">
        <img src={horse} alt="Horse" className="horse-img" />

        <div className="title-wrapper">
          <h1 className="title-main premium-text">{churchName}</h1>

          {fireworks.map((f) => (
            <div
              key={f.id}
              className="firework-sparks"
              style={{
                left: `${f.x}%`,
                top: `${f.y}%`,
              }}
            />
          ))}
        </div>

        <img src={horse} alt="Horse" className="horse-img" />
      </div>

      <h2 className="title-sub">{eventName}</h2>
    </>
  );
}
