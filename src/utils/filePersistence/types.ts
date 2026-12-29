// Restoration note: this module was restored as a stub that only exported
// TurnStartTime. filePersistence.ts imports the values below, and the missing
// exports made `import('src/cli/print.js')` fail, which hung `-p` mode.
// Values mirror the upstream defaults.

export type TurnStartTime = number

export const OUTPUTS_SUBDIR = 'outputs'

export const FILE_COUNT_LIMIT = 1000

export const DEFAULT_UPLOAD_CONCURRENCY = 5

export type PersistedFile = {
  filename: string
  file_id: string
}

export type FailedPersistence = {
  filename: string
  error: string
}

export type FilesPersistedEventData = {
  files: PersistedFile[]
  failed: FailedPersistence[]
}
