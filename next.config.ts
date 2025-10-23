import type { NextConfig } from "next"

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "kuvica.vercel.app",
			},
			{
				protocol: "https",
				hostname: "example.com",
			},
		],
	},
}

export default nextConfig
