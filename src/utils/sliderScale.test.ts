import { describe, expect, it } from 'vitest'
import { createLogScale, SLIDER_STEPS } from './sliderScale'

const scale = createLogScale(1000, 1_00_00_000, 100)

describe('createLogScale (₹1K to ₹1Cr)', () => {
  it('puts ₹1K, ₹10K, ₹1L, ₹10L and ₹1Cr evenly along the slider', () => {
    expect(scale.toSlider(1000)).toBe(0)
    expect(scale.toSlider(10_000)).toBe(250)
    expect(scale.toSlider(1_00_000)).toBe(500)
    expect(scale.toSlider(10_00_000)).toBe(750)
    expect(scale.toSlider(1_00_00_000)).toBe(SLIDER_STEPS)
  })

  it('moves the thumb a fair way for everyday amounts', () => {
    expect(scale.toSlider(5_00_000)).toBe(675)
  })

  it('turns slider positions back into round amounts', () => {
    expect(scale.fromSlider(0)).toBe(1000)
    expect(scale.fromSlider(500)).toBe(1_00_000)
    expect(scale.fromSlider(SLIDER_STEPS)).toBe(1_00_00_000)
    expect(scale.fromSlider(675)).toBe(5_01_000)
  })

  it('never goes down as the slider moves right', () => {
    let previous = 0
    for (let position = 0; position <= SLIDER_STEPS; position++) {
      const amount = scale.fromSlider(position)
      expect(amount).toBeGreaterThanOrEqual(previous)
      previous = amount
    }
  })

  it('clamps values outside the range', () => {
    expect(scale.toSlider(10)).toBe(0)
    expect(scale.toSlider(5_00_00_000)).toBe(SLIDER_STEPS)
    expect(scale.fromSlider(-5)).toBe(1000)
  })
})
