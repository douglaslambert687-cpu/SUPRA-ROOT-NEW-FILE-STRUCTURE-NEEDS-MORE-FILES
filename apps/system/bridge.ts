import { callsAppManager } from '../calls/manager'
import { messagingAppManager } from '../messaging/manager'
import { notificationsAppManager } from '../notifications/manager'
import { presenceAppManager } from '../presence/manager'
import { systemAppManager } from '../system/manager'
import { tasksAppManager } from '../tasks/manager'
import { videoAppManager } from '../video/manager'
import { vpnAppManager } from '../vpn/manager'

export const appBridge = {
  calls: callsAppManager,
  messaging: messagingAppManager,
  notifications: notificationsAppManager,
  presence: presenceAppManager,
  system: systemAppManager,
  tasks: tasksAppManager,
  video: videoAppManager,
  vpn: vpnAppManager
}
