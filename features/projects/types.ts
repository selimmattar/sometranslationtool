export interface Project {
  id: string
  name: string
  description: string
  slug: string
  languagesCount: number
  keysCount: number
  missingCount: number
  lastUpdatedAt: string
  createdAt: string
}

export interface CreateProjectInput {
  name: string
  description: string
}
