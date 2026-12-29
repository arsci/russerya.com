import type { ComponentType } from 'react'
import { z } from 'zod'

const frontmatter = z.object({
  title: z.string(),
  description: z.string().optional(),
  author: z.string(),
  date: z.string(),
  category: z.string(),
  ogImage: z.string(),
})

interface PostModules {
  keys(): string[]
  (path: string): { default: ComponentType; frontmatter: unknown }
}

declare const require: {
  context(directory: string, recursive: boolean, pattern: RegExp): PostModules
}

// The bundler tracks this directory, including newly added and renamed posts.
const modules = require.context('../content/blog', true, /^\.\/(tech|van|home)\/.*\.mdx$/)
const posts = modules.keys().sort().map((path) => {
  const post = modules(path)
  const metadata = frontmatter.safeParse(post.frontmatter)
  if (!metadata.success) throw new Error(`Invalid frontmatter in ${path}: ${metadata.error.message}`)
  return {
    ...metadata.data,
    slug: '/blog/' + path.slice(2, -4),
    Content: post.default,
  }
})

export const allTechPosts = posts.filter(post => post.slug.startsWith('/blog/tech/'))
export const allVanPosts = posts.filter(post => post.slug.startsWith('/blog/van/'))
export const allHomePosts = posts.filter(post => post.slug.startsWith('/blog/home/'))
