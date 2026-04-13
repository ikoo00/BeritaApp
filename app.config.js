import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  name: 'BeritaApp',
  slug: 'BeritaApp',
  extra: {
    newsApiKey: process.env.NEWS_API_KEY,
    newsApiBaseUrl: process.env.NEWS_API_BASE_URL,
  },
});
