'use client'

import { useMDXComponent } from 'next-contentlayer2/hooks'

export default function MdxClient({ code }: { code: string }) {
  const MDXContent = useMDXComponent(code)
  return <MDXContent />
}
