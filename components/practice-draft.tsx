"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import type { PracticeState } from "@/lib/practice-state";

export type DraftHandle = { flush: () => Promise<boolean> };

type Props = {
  owner: string;
  unit: string;
  ids: string[];
  index: number;
  draft: string;
  revision: number;
  setDraft: (value: string) => void;
  ref: Ref<DraftHandle>;
};

export function PracticeDraft({ owner, unit, ids, index, draft, revision, setDraft, ref }: Props) {
  const [status, show] = useState("");
  const [conflict, choose] = useState<PracticeState | null>(null);
  const [retry, repeat] = useState(0);
  const base = useRef(revision);
  const original = useRef(draft);
  const pending = useRef<Promise<boolean> | null>(null);
  const blocked = useRef(false);
  const active = useRef(false);
  const edited = useRef(false);
  const item = ids[index];
  const signature = JSON.stringify(ids);
  const storageKey = JSON.stringify(["wiu-draft", owner, unit, item]);

  useEffect(() => {
    active.current = true;
    try {
      const local = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      if (local?.signature === signature && typeof local.value === "string" &&
          Number.isSafeInteger(local.revision) && local.value !== original.current) {
        base.current = local.revision;
        setDraft(local.value);
      }
    } catch { /* Storage may be disabled. */ }
    return () => { active.current = false; };
  }, [storageKey, signature, setDraft]);

  useEffect(() => {
    function reconnect() { repeat(n => n + 1); }
    window.addEventListener("online", reconnect);
    return () => window.removeEventListener("online", reconnect);
  }, []);

  useEffect(() => {
    if (draft === original.current && !pending.current) {
      if (edited.current) {
        try { sessionStorage.removeItem(storageKey); } catch {}
      }
      return;
    }
    edited.current = true;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ signature, value: draft, revision: base.current }));
    } catch { /* The web save can still succeed. */ }
  }, [draft, storageKey, signature]);

  async function flush(): Promise<boolean> {
    if (pending.current) {
      if (!(await pending.current)) return false;
      return flush();
    }
    if (!active.current || blocked.current) return false;
    if (original.current === draft) {
      try { sessionStorage.removeItem(storageKey); } catch {}
      show("");
      return true;
    }
    show("Đang lưu nháp…");
    const send = async () => {
      try {
        const response = await fetch("/api/practice", {
          method: "POST", redirect: "error", keepalive: true,
          headers: { "Content-Type": "application/json", "X-Practice": "1" },
          body: JSON.stringify({ owner, unit, ids, index, revision: base.current, answers: { [item]: draft } }),
          signal: AbortSignal.timeout(10000),
        });
        if (!response.ok && response.status !== 409) throw Error();
        const { state }: { state: PracticeState } = await response.json();
        if (!active.current) return false;
        base.current = state.revision;
        if (state.index > index) {
          blocked.current = true;
          show("Một thiết bị khác đã học tiếp. Mở lại bài để cập nhật.");
          return false;
        }
        if (response.status === 409) {
          blocked.current = true;
          choose(state);
          show("Có hai bản nháp cho câu này.");
          return false;
        }
        original.current = draft;
        try {
          const stored = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
          if (stored?.value === draft) sessionStorage.removeItem(storageKey);
          else if (stored) sessionStorage.setItem(storageKey, JSON.stringify({ ...stored, revision: state.revision }));
        } catch {}
        show("Đã lưu nháp trên web");
        return true;
      } catch {
        if (active.current) show("Chưa lưu được nháp");
        return false;
      }
    };
    pending.current = send();
    try { return await pending.current; } finally { pending.current = null; }
  }

  useImperativeHandle(ref, () => ({ flush }));
  const latest = useRef<() => Promise<boolean>>(async () => false);
  useEffect(() => { latest.current = flush; });
  useEffect(() => {
    if (conflict || !edited.current) return;
    const timer = window.setTimeout(() => void latest.current(), 450);
    function hide() {
      if (document.visibilityState === "hidden") void latest.current();
    }
    document.addEventListener("visibilitychange", hide);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [draft, conflict, retry]);

  if (!status) return null;
  return <div className="mt-3 text-sm text-muted">
    <span role="status">{status}</span>
    {status === "Chưa lưu được nháp" &&
      <button type="button" className="ml-3 underline" onClick={() => repeat(n => n + 1)}>Thử lại</button>}
    {conflict && <div className="grid gap-2">
      <p className="break-words">Bản trên web · {conflict.answers[item] || "Trống"}</p>
      <button type="button" className="study-row" onClick={() => {
        blocked.current = false;
        original.current = conflict.answers[item] ?? "";
        choose(null);
        repeat(n => n + 1);
      }}>Giữ câu đang nhập</button>
      <button type="button" className="study-row" onClick={() => {
        blocked.current = false;
        original.current = conflict.answers[item] ?? "";
        try { sessionStorage.removeItem(storageKey); } catch {}
        setDraft(original.current);
        choose(null);
        show("Đã chọn bản trên web");
      }}>Dùng bản trên web</button>
    </div>}
  </div>;
}
