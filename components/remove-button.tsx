"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { quietClass } from "@/components/ui";
import { dropCueSet, dropDoc } from "@/lib/actions";

export function RemoveButton({ id, kind }: { id: string; kind: "doc" | "cue" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  return (
    <button
      className={quietClass}
      disabled={pending}
      onClick={async () => {
        setPending(true);
        if (kind === "doc") await dropDoc(id);
        else await dropCueSet(id);
        router.refresh();
        setPending(false);
      }}
      type="button"
    >
      Xóa
    </button>
  );
}
