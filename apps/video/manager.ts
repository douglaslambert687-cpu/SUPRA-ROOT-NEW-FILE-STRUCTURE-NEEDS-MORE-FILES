import { videoEvents } from './events'
import type { VideoEvent } from '../../subsystems/video/contracts'

export function handleVideoEvent(event: VideoEvent) {
  videoEvents.emit(event)
}

export function handleSystemEvent(event: { type: string; payload: any }) {
  if (event.type === 'video.event') {
    handleVideoEvent(event.payload)
  }
}

export const videoAppManager = {
  handleVideoEvent,
  handleSystemEvent
}
