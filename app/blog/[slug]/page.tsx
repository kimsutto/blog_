import { allPosts } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import MdxClient from './MdxClient'

type PageProps = { params: Promise<{ slug: string }> }

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = allPosts.find((p) => p.slug === slug && !p.draft)
  if (!post) return notFound()

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <article className="mt-10">
        <MdxClient code={post.body.code} />
      </article>
    </main>
  )
}
