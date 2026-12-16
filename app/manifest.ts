import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wiuedu Learning Platform",
    short_name: "Wiuedu",
    description: "Học tiếng Anh cho người Việt.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#0f6e68",
    lang: "vi",
    icons: [192, 512].map(n => ({ src: "/install-icon?size=" + n, sizes: n + "x" + n, type: "image/png" })),
    shortcuts: [
      { name: "Hội thoại tự do", url: "/lab/index.html" },
      { name: "Bài đã tải", url: "/offline.html" },
      { name: "Ôn lướt", short_name: "Lướt", url: "/luot", description: "Một thẻ đến hạn" },
      { name: "Tắm ngôn ngữ", short_name: "Tắm", url: "/tam", description: "Nghe từ rồi nghĩa" },
    ],
  };
}
