import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://grantcraft-writing-co.amsitservices.com/sitemap.xml",
  };
}
