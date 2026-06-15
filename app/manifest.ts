import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kikki's Cafe — Raipur",
    short_name: "Kikki's Cafe",
    description:
      "Raipur's favourite comfort café. 100% pure vegetarian — Chinese, Continental, Italian & South Indian. Since 2015.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf5ea",
    theme_color: "#f6ecda",
    categories: ["food", "restaurant", "lifestyle"],
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
