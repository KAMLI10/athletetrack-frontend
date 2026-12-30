// Every /api request is passed on to the backend. The browser only talks to the frontend,
// so the login cookie keeps working.
const backend = process.env.BACKEND_URL || 'http://localhost:4000';

export default {
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${backend}/api/:path*` }];
  },
};
