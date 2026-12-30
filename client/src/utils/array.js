export function toggleListItem(items, item) {
  return items.includes(item)
    ? items.filter((currentItem) => currentItem !== item)
    : [...items, item]
}
