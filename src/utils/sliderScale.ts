export const SLIDER_STEPS = 1000

export interface SliderScale {
  toSlider: (value: number) => number
  fromSlider: (position: number) => number
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

// Log scale for the loan amount slider. On a normal slider from ₹1K to ₹1Cr,
// amounts like ₹5L sit right at the start and the thumb barely moves.
// On a log scale ₹1K, ₹10K, ₹1L, ₹10L and ₹1Cr are evenly spaced.
export function createLogScale(min: number, max: number, step: number): SliderScale {
  const range = Math.log(max / min)

  return {
    toSlider(value) {
      const fraction = Math.log(clamp(value, min, max) / min) / range
      return Math.round(fraction * SLIDER_STEPS)
    },
    fromSlider(position) {
      const fraction = clamp(position, 0, SLIDER_STEPS) / SLIDER_STEPS
      const value = min * Math.exp(fraction * range)
      return clamp(roundToThreeDigits(value, step), min, max)
    },
  }
}

// Keeps dragged values round: 543217 -> 543000
function roundToThreeDigits(value: number, minStep: number) {
  const digits = Math.floor(Math.log10(value)) + 1
  const step = Math.max(minStep, Math.pow(10, digits - 3))
  return Math.round(value / step) * step
}
