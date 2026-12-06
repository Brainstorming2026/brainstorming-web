import { guideCoverUrl } from '../../../../../config/guide-files.ts'

const EMAIL_ASSETS_BASE = 'https://brainstorming.la/email'

export const BRAINSTORMING_LOGO_URL = `${EMAIL_ASSETS_BASE}/logo.png`

export const SOCIAL_ICON_URLS: Record<string, string> = {
  'footer-linkedln': `${EMAIL_ASSETS_BASE}/footer-linkedln.png`,
  'footer-facebook': `${EMAIL_ASSETS_BASE}/footer-facebook.png`,
  'footer-ig': `${EMAIL_ASSETS_BASE}/footer-ig.png`,
  'footer-yt': `${EMAIL_ASSETS_BASE}/footer-yt.png`,
  'footer-tiktok': `${EMAIL_ASSETS_BASE}/footer-tiktok.png`,
}

// Las portadas de correo también se sirven desde R2.
export const guideCoverEmailUrl = guideCoverUrl
