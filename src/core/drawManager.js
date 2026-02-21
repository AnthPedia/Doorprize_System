import { getRandomItem } from "./randomizer";

export function rollItem(list, usedIds) {
  return getRandomItem(list, usedIds);
}
