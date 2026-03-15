import { Project, CreateProjectInput } from "../types"

const mockProjects: Project[] = [
  {
    id: "proj_1",
    name: "Marketing Website",
    description: "Main marketing site translations",
    slug: "marketing-website",
    languagesCount: 5,
    keysCount: 342,
    missingCount: 18,
    lastUpdatedAt: "2026-03-08T14:23:00Z",
    createdAt: "2025-11-01T09:00:00Z",
  },
  {
    id: "proj_2",
    name: "Web App",
    description: "Core product SaaS translations",
    slug: "web-app",
    languagesCount: 8,
    keysCount: 1204,
    missingCount: 95,
    lastUpdatedAt: "2026-03-09T10:11:00Z",
    createdAt: "2025-10-15T09:00:00Z",
  },
  {
    id: "proj_3",
    name: "Mobile App",
    description: "iOS and Android app strings",
    slug: "mobile-app",
    languagesCount: 12,
    keysCount: 876,
    missingCount: 0,
    lastUpdatedAt: "2026-03-07T17:30:00Z",
    createdAt: "2025-09-01T09:00:00Z",
  },
  {
    id: "proj_4",
    name: "Help Center",
    description: "Support documentation translations",
    slug: "help-center",
    languagesCount: 3,
    keysCount: 210,
    missingCount: 42,
    lastUpdatedAt: "2026-03-01T08:00:00Z",
    createdAt: "2025-12-10T09:00:00Z",
  },
]

export const projectService = {
  async list(): Promise<Project[]> {
    await delay(300)
    return mockProjects
  },

  async getById(id: string): Promise<Project | null> {
    await delay(200)
    return mockProjects.find((p) => p.id === id) ?? null
  },

  async create(input: CreateProjectInput): Promise<Project> {
    await delay(400)
    const project: Project = {
      id: `proj_${Date.now()}`,
      name: input.name,
      description: input.description,
      slug: input.name.toLowerCase().replace(/\s+/g, "-"),
      languagesCount: 0,
      keysCount: 0,
      missingCount: 0,
      lastUpdatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    }
    mockProjects.push(project)
    return project
  },
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}
