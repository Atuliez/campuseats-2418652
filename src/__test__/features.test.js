import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  it('adds an item that is not already a favourite', () => {
    expect(toggleFavourite(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('removes an item that is already a favourite', () => {
    expect(toggleFavourite(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('handles an empty favourites list', () => {
    expect(toggleFavourite([], 'a')).toEqual(['a'])
  })
})
