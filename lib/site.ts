// GitHub project sites live under /repository-name; local development uses /.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""
export const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || `http://localhost:3000${basePath}`
).replace(/\/$/, "")

export function assetPath(path: string): string {
  return `${basePath}${path}`
}
