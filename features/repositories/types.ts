export type SyncJobStatus = "pending" | "running" | "completed" | "failed"

export interface Repository {
  id: string
  name: string
  fullName: string
  cloneUrl: string
  branch: string
  translationsPath: string
  lastSyncedAt: string | null
  status: "connected" | "disconnected" | "syncing"
  projectId: string
}

export interface SyncJob {
  id: string
  repositoryId: string
  status: SyncJobStatus
  startedAt: string
  completedAt: string | null
  keysImported: number
  errors: string[]
}
