import Link from 'next/link'
import { allPosts } from 'contentlayer/generated'

export default function BlogPage() {
  const posts = allPosts
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date > b.date ? -1 : 1))

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-bold">Blog</h1>

      <ul className="mt-8 space-y-6">
        {posts.map((p) => (
          <li key={p._id}>
            <Link className="text-lg font-semibold underline" href={p.url}>
              {p.title}
            </Link>
            <div className="mt-1 text-sm opacity-70">
              {new Date(p.date).toLocaleDateString('ko-KR')}
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
