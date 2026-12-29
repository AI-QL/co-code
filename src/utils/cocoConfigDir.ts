import { homedir } from 'os'
import { join } from 'path'

export function getCocoConfigDir(): string {
  return process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), '.coco')
}

export function getCocoGlobalConfigFile(): string {
  return join(getCocoConfigDir(), '.claude.json')
}
