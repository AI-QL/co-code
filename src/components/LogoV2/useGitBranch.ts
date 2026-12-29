import { readGitBranchSync } from '../../utils/gitBranchSync.js'

export function useGitBranch(): string | undefined {
  return readGitBranchSync()
}
