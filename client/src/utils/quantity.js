const fractions = {
  '¼': 0.25,
  '½': 0.5,
  '¾': 0.75,
  '⅓': 1 / 3,
  '⅔': 2 / 3,
  '⅛': 0.125,
  '⅜': 0.375,
  '⅝': 0.625,
  '⅞': 0.875,
}

const fractionSymbols = [
  { value: 0.125, symbol: '⅛' },
  { value: 0.25, symbol: '¼' },
  { value: 0.375, symbol: '⅜' },
  { value: 0.5, symbol: '½' },
  { value: 0.625, symbol: '⅝' },
  { value: 0.75, symbol: '¾' },
  { value: 0.875, symbol: '⅞' },
]

function formatQuantity(value) {
  const rounded = Math.round(value * 8) / 8
  const whole = Math.floor(rounded)
  const decimal = rounded - whole

  const fraction = fractionSymbols.find(
    (item) => Math.abs(item.value - decimal) < 0.001
  )

  if (!fraction) return String(Number(rounded.toFixed(2)))

  if (whole === 0) return fraction.symbol

  return `${whole}${fraction.symbol}`
}

export function scaleIngredientQuantity(
  quantity,
  originalServings,
  selectedServings
) {
  if (!originalServings || !selectedServings) return quantity

  const match = quantity.match(
    /^(\d+(?:\.\d+)?|[¼½¾⅓⅔⅛⅜⅝⅞])(\s*)(.*)$/
  )

  if (!match) return quantity

  const [, amount, , unit] = match

  const originalAmount = fractions[amount] ?? Number(amount)

  if (!Number.isFinite(originalAmount)) return quantity

  const scaledAmount =
    (originalAmount / originalServings) * selectedServings

  const formattedAmount = formatQuantity(scaledAmount)

  return unit ? `${formattedAmount} ${unit}` : formattedAmount
}
