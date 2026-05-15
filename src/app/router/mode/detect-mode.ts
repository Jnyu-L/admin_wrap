// 运行模式检测：通过 URL 参数（?embed=1）或 iframe 上下文判断当前运行形态
import type { AppMode } from './mode.types'

export function detectMode(): AppMode {
  const params = new URLSearchParams(window.location.search)
  if (params.get('embed') === '1') return 'embed'

  if (window.self !== window.top) return 'embed'

  return 'full'
}
