import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/checkout",
          "/login",
          "/branch1",
          "/branch2",
          "/branch3",
          "/branch4",
          "/branch5",
        ],
      },
    ],
    sitemap: "https://coffeehouselab.vercel.app/sitemap.xml",
    host: "https://coffeehouselab.vercel.app",
  };
}
