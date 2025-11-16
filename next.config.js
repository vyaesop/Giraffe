/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "localhost",
			},
			{
				protocol: "https",
				hostname: "girrafe-jet.vercel.app",
			},
		],
	},
};

module.exports = nextConfig;
