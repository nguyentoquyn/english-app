import type { Metadata } from "next";
import "@fontsource-variable/nunito-sans";
import "@fontsource-variable/literata";
import "./globals.css";
import "./workspace.css";
import "./motion.css";
import "./harbor.css";
import "./study-view.css";
import "./sky.css";
import "./quests.css";
import { AssistantRoot } from "@/components/assistant";
import { appearanceOf } from "@/lib/prefs";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: { default: "Wiuedu Learning Platform", template: "%s · Wiuedu Learning Platform" },
  description: "Học tiếng Anh cho người Việt: lộ trình, từ vựng, nghe, nói, đọc và viết.",
  appleWebApp: { capable: true, title: "Wiuedu", statusBarStyle: "default" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const look = appearanceOf(user?.profile ?? {});
  return (
    <html
      lang="vi"
      className="h-full"
      data-theme={look.theme}
      data-font={look.fontSize}
      data-ipa={look.showIpa ? "on" : "off"}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <AssistantRoot>{children}</AssistantRoot>
      </body>
    </html>
  );
}
