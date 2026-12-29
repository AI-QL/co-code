import { readFileSync, statSync } from 'fs'
import { isAbsolute, join, resolve } from 'path'
import { getCwd } from './cwd.js'
import { findGitRoot } from './git.js'

/**
 * Reads the current git branch for the cwd synchronously, or returns
 * undefined when the cwd is not in a git repo. Synchronous because the logo
 * is rendered once at startup and would not pick up a late async result.
 * Detached HEAD yields the short SHA.
 */
export function readGitBranchSync(): string | undefined {
  try {
    const root = findGitRoot(getCwd())
    if (!root) return undefined
    let gitDir = join(root, '.git')
    if (statSync(gitDir).isFile()) {
      // Worktree / submodule: ".git" is a file containing "gitdir: <path>"
      const target = readFileSync(gitDir, 'utf8').match(/^gitdir:\s*(.+)$/m)?.[1]
      if (!target) return undefined
      gitDir = isAbsolute(target.trim()) ? target.trim() : resolve(root, target.trim())
    }
    const head = readFileSync(join(gitDir, 'HEAD'), 'utf8').trim()
    const ref = head.match(/^ref:\s*refs\/heads\/(.+)$/)?.[1]
    return ref ?? (head ? head.slice(0, 7) : undefined)
  } catch {
    return undefined
  }
}
