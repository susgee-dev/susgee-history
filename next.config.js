/** @type {import('next').NextConfig} */
const nextConfig = {
	agentRules: false,
	output: process.env.NEXT_STANDALONE ? 'standalone' : undefined,
	images: {
		remotePatterns: [
			{ protocol: 'https', hostname: 'static-cdn.jtvnw.net' },
			{ protocol: 'https', hostname: 'cdn.lilb.dev' },
			{ protocol: 'https', hostname: 'cdn.frankerfacez.com' },
			{ protocol: 'https', hostname: 'cdn.betterttv.net' },
			{ protocol: 'https', hostname: 'cdn.jiltv.app' }
		]
	},
	allowedDevOrigins: ['192.168.178.100']
};

module.exports = nextConfig;
