import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/thank-you"],
      },
    ],
    sitemap: "https://knowledgeduniya.com/sitemap.xml",
  };
}
