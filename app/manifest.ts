import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Flora Jewels Indore",
    short_name: "Flora Jewels",
    description: "Indore's biggest artificial jewellery store",
    start_url: "/",
    display: "standalone",
    background_color: "#fff8fb",
    theme_color: "#d6246e",
    icons: [{ src: "/icon.jpg", sizes: "150x150", type: "image/jpeg" }],
  };
}
