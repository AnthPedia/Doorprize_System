export function getRandomItem(list, usedIds) {
  const available = list.filter((item) => !usedIds.includes(item.id));

  if (available.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}
