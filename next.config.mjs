import path from 'path'
import { withContentlayer } from 'next-contentlayer2'

const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // ✅ 'contentlayer/generated'를 실제 생성 경로로 강제 연결
    config.resolve.alias['contentlayer/generated'] = path.join(
      process.cwd(),
      '.contentlayer/generated'
    )
    return config
  },
}

export default withContentlayer(nextConfig)
