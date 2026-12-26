export default () => ({ rules: { userAgent: "*", disallow: ["/admin", "/return"] }, sitemap: process.env.SITE_URL + "/sitemap.xml" });
