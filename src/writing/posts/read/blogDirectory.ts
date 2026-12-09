import path from 'node:path'

/** Where posts live: a folder per post, each with an article.json. */
export const BLOG_DIRECTORY = path.join(process.cwd(), 'content/blog')
