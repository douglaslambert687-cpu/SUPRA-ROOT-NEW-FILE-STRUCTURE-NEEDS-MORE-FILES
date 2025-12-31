import type { VideoEvent } from '../../subsystems/video/contracts'

export type VideoAppEvent = VideoEvent

type Listener = (event: VideoAppEvent) => void

const listeners = new Set<Listener>()

export function emit(event: VideoAppEvent) {
  for (const listener of listeners) {
    listener(event)
  }
}

export function on(listener: Listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const videoEvents = {
  emit,
  on
}
