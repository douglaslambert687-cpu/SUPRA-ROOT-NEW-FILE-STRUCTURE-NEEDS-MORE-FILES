import { videoManager } from '../../subsystems/video/manager'
import type { VideoEligibility } from '../../subsystems/video/contracts'

export function computeEligibility(input: {
  identityId: string
  vpnRegion: string
  gpsRegion: string
  reachable: boolean
  active: boolean
}): VideoEligibility {
  return videoManager.computeEligibility(input)
}

export function updateEligibility(input: {
  identityId: string
  vpnRegion: string
  gpsRegion: string
  reachable: boolean
  active: boolean
}) {
  return videoManager.applyEligibilityUpdate(input)
}

export function startSession(input: {
  sessionId: string
  initiatorId: string
  recipientId: string
  eligibility: VideoEligibility
}) {
  return videoManager.createSession(input)
}

export function endSession(sessionId: string) {
  return videoManager.endSession(sessionId)
}

export const videoApp = {
  computeEligibility,
  updateEligibility,
  startSession,
  endSession
}
