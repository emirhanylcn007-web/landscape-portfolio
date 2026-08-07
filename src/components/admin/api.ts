export class AdminApiError extends Error {
  fields?: Record<string, string>
  status?: number

  constructor(message: string, fields?: Record<string, string>, status?: number) {
    super(message)
    this.name = "AdminApiError"
    this.fields = fields
    this.status = status
  }
}

export async function adminFetch<T = unknown>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  })

  if (response.status === 401) {
    if (typeof window !== "undefined") {
      window.location.href = "/admin/login"
    }
    throw new AdminApiError("Unauthorized", undefined, 401)
  }

  if (!response.ok) {
    let message = "Something went wrong."
    let fields: Record<string, string> | undefined
    try {
      const data = (await response.json()) as {
        error?: string
        fields?: Record<string, string>
      }
      if (data.error) message = data.error
      if (data.fields) fields = data.fields
    } catch {
      // fall back to generic message
    }
    throw new AdminApiError(message, fields, response.status)
  }

  return (await response.json()) as T
}
