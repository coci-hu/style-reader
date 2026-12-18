import type { Reading } from '../utils/reading'

let images: string[] = []
let reading: Reading | null = null

export function setImages(next: string[]) {
  images = next
  reading = null
}

export function getImages(): string[] {
  return images
}

export function setReading(next: Reading) {
  reading = next
}

export function getReading(): Reading | null {
  return reading
}
