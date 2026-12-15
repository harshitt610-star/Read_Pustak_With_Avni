import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchCrawlers = [
    "Googlebot",
    "Google-Extended",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Perplexity-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "Applebot",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Amazonbot",
    "DuckDuckBot",
    "YouBot",
    "cohere-ai",
    "CCBot",
  ];

  return {
    rules: [
      ...aiAndSearchCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.readpustakwithavni.com/sitemap.xml",
    host: "https://www.readpustakwithavni.com",
  };
}

