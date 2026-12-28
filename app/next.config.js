module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
        pathname: '/static-assets/**'
      }
    ]
  },
  reactStrictMode: true,
  transpilePackages: ['@craftercms/experience-builder', '@craftercms/studio-ui'],
};
