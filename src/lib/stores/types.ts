import type { Project } from "@/types"

export type ProjectStatus = "draft" | "published"

export interface AdminProject extends Project {
  status: ProjectStatus
  order: number
  tags?: string[]
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  phone?: string
  projectType?: string
  createdAt: string
  read: boolean
}
