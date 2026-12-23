import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InteractUp — Accelerating Potential",
    short_name: "InteractUp",
    description:
      "A student-led leadership and public speaking community. Fourteen programmes, a 30-second speak booth and a seven-day growth roadmap.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4efe3",
    theme_color: "#f4efe3",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
