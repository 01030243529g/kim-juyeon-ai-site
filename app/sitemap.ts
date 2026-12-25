import type { MetadataRoute } from "next";
import { allColumns, siteUrl } from "../lib/columns";
import posts from "../data/blog-posts.json";
const siteContentDate = "2026-12-26";
const gameModified = "2026-12-11T02:05:36Z";
export default function sitemap(): MetadataRoute.Sitemap {
  const latestColumn = allColumns[0]?.date ?? siteContentDate;
  const latestHome = [siteContentDate,latestColumn,...posts.map(post => post.date)].sort().at(-1) ?? siteContentDate;
  return [
    { url: siteUrl, lastModified: latestHome, changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/columns", lastModified: latestColumn, changeFrequency: "weekly", priority: 0.8 },
    ...["hold-3-seconds","three-kingdoms-match","redcliff-fire-shooter","galaxy-airforce-shooter"].map(game => ({url: siteUrl + "/games/" + game + "/",lastModified:gameModified,changeFrequency:"monthly" as const,priority:0.7})),
    ...allColumns.map(column => ({ url: siteUrl + "/columns/" + column.slug, lastModified: new Date(column.date + "T09:00:00+09:00"), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
