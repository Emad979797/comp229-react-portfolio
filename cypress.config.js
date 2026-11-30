export default {
  video: true,
  screenshotOnRunFailure: true,
  e2e: {
    supportFile: false,
    baseUrl: process.env.CYPRESS_BASE_URL || "http://127.0.0.1:3003",
  },
};
