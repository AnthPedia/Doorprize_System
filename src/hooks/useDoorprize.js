import { useState } from "react";

export function useDoorprize(initialParticipants, initialPrizes) {
  const [participants] = useState(initialParticipants);
  const [prizes] = useState(initialPrizes);
  const [winners, setWinners] = useState([]);

  return { participants, prizes, winners, setWinners };
}
