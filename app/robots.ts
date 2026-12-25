import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/columns";

export default function robots(): MetadataRoute.Robots {
  return { rules: ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended", "Yeti"].map(userAgent => ({userAgent, allow:"/"})), sitemap: siteUrl + "/sitemap.xml" };
}
