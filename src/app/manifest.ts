import type { MetadataRoute } from "next";
import { CONTACT_CONFIG } from "@/config/contact";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CONTACT_CONFIG.brandName,
    short_name: CONTACT_CONFIG.shortMark,
    description:
      "Web engineering, Shopify e-commerce, brand systems, and performance media buying across Pakistan, Middle East, and global markets.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0908",
    theme_color: "#0A0908",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
