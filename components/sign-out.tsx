"use client";

import {storage} from "@/public/offline-db.js";
import { useRouter } from "next/navigation";
import { quietClass } from "@/components/ui";
import { authClient } from "@/lib/auth-client";
import { READY_COOKIE } from "@/lib/ready-cookie";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className={quietClass}
      onClick={async () => {
        document.cookie = `${READY_COOKIE}=; Path=/; Max-Age=0`;
        await storage(null,"").catch(()=>{});
        await authClient.signOut();
        router.push("/");
        router.refresh();
      }}
      type="button"
    >
      Thoát
    </button>
  );
}
