"use client";
import { StudyIcon } from "@/components/study-icon";

import { useEffect, useEffectEvent, useLayoutEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PracticeDraft, type DraftHandle } from "@/components/practice-draft";
import Link from "next/link";
import { AnswerForm } from "@/components/answer-form";
import { FocusMode } from "@/components/focus-mode";
import { SoundToggle } from "@/components/sound-toggle";
import { buttonClass, panelClass, ProgressBar, quietClass } from "@/components/ui";
import { activityNote, gradeActivity } from "@/content/grade";
import type { Accent, Activity } from "@/content/types";
import {Sparkles,Pilot} from "./sky";
import { buzz, playCue } from "@/lib/cue";
import { finishCheckpoint, recordAnswer } from "@/lib/actions";

type Result = { correct: boolean; expected: string; explain: string };

let keyOwner: string | null = null;

export function Player({
  activities,
  checkpoint = [],
  unitId,
  startIndex = 0, initialDraft = "", owner, revision = 0,
  accent,
  focus = true,
  onEngage,
}: {
  activities: Activity[];
  checkpoint?: Activity[];
  unitId?: string;
  startIndex?: number; initialDraft?:string; owner?:string; revision?:number;
  accent: Accent;
  focus?: boolean;
  onEngage?: () => void;
}) {
  const [phase, setPhase] = useState<"practice" | "bridge" | "check" | "done">(activities.length ? "practice" : checkpoint.length ? "bridge" : "done");
  const [combo,setCombo]=useState(0);
  const [index, setIndex] = useState(startIndex);
  const [draft, setDraft] = useState(initialDraft);
  const [result, setResult] = useState<Result | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState<{ correct: number; total: number; score: number; passed: boolean; details: Result[] } | null>(null);
  const [tally, setTally] = useState({ correct: 0, total: 0, miss: "" });
  const started = useRef(0);
  useLayoutEffect(() => { started.current = Date.now(); }, []);
  const router = useRouter();
  const draftHandle = useRef<DraftHandle>(null);
  const saving = useRef(false);

  async function pausePractice() {
    if (saving.current || pending) return;
    saving.current = true;
    setPending(true);
    try {
      if (draftHandle.current && !(await draftHandle.current.flush())) return;
      router.push("/hom-nay");
      router.refresh();
    } finally {
      saving.current = false;
      setPending(false);
    }
  }

  const finishing = useRef(false);
  const playerId = useId();
  const live = useRef({ phase, index, draft, result, pending, answers, unitId, activities, checkpoint });
  useLayoutEffect(() => { live.current = { phase, index, draft, result, pending, answers, unitId, activities, checkpoint }; });

  const list = phase === "check" ? checkpoint : activities;
  const activity = list[index];
  const left = Math.max(list.length - index - (result ? 1 : 0), 0);

  function resetClock() {
    started.current = Date.now();
  }

  async function grade() {
    if (saving.current || live.current.pending) return;
    const now = live.current;
    const currentList = now.phase === "check" ? now.checkpoint : now.activities;
    const current = currentList[now.index];
    if (!current || !now.draft.trim() || now.result) return;
    if (draftHandle.current) {
      saving.current = true;
      setPending(true);
      const saved = await draftHandle.current.flush();
      saving.current = false;
      setPending(false);
      if (!saved || live.current.draft !== now.draft) return;
    }
    setError("");
    const graded = gradeActivity(current, now.draft);
    const local = { correct: graded.correct, expected: graded.expected, explain: activityNote(current) };
    setResult(local);
    setCombo(n=>local.correct?n+1:0);
    if (now.phase === "practice") {
      setTally((prev) => ({
        correct: prev.correct + (local.correct ? 1 : 0),
        total: prev.total + 1,
        miss: local.correct ? prev.miss : local.explain,
      }));
    }
    playCue(local.correct ? "ok" : "bad");
    if (!local.correct) buzz(35);
    if (now.phase === "check") {
      setAnswers((prev) => ({ ...prev, [current.id]: now.draft }));
      return;
    }
    const seconds = Math.round((Date.now() - started.current) / 1000);
    setPending(true);
    void recordAnswer(current.id, now.draft, seconds, now.unitId).then((saved) => {
      if (!saved.ok) setError(saved.message);
    }).catch(() => setError("Chưa xác nhận được tiến độ. Hãy kiểm tra kết nối.")).finally(() => setPending(false));
  }

  async function next() {
    if (live.current.pending || saving.current) return;
    const now = live.current;
    const currentList = now.phase === "check" ? now.checkpoint : now.activities;
    const current = currentList[now.index];
    if (!current) return;
    const atEnd = now.index >= currentList.length - 1;
    if (now.phase === "check" && atEnd && now.unitId) {
      if (finishing.current) return;
      finishing.current = true;
      setError("");
      setPending(true);
      const saved = await finishCheckpoint(
        now.unitId,
        { ...now.answers, [current.id]: now.draft },
        Math.max(1, Math.round((Date.now() - started.current) / 1000)),
      ).catch(() => ({ok:false as const,message:"Chưa xác nhận được kết quả. Kiểm tra kết nối trước khi nộp lại."}));
      setPending(false);
      finishing.current = false;
      if (!saved.ok) {
        setError(saved.message);
        return;
      }
      playCue(saved.passed ? "ok" : "bad");
      buzz(saved.passed ? [20, 30, 20] : 40);
      setSummary({
        correct: saved.correct,
        total: saved.total,
        score: saved.score,
        passed: saved.passed,
        details: saved.details,
      });
      setPhase("done");
      return;
    }
    if (atEnd) {
      if (now.phase === "practice" && now.checkpoint.length) {
        setPhase("bridge");
        setDraft("");
        setResult(null);
        setIndex(0);
        resetClock();
        return;
      }
      playCue("ok");
      buzz([20, 30, 20]);
      setPhase("done");
      return;
    }
    setIndex((value) => value + 1);
    setDraft("");
    setResult(null);
    resetClock();
  }

  const handleAnswerKey = useEffectEvent(() => {
    if (live.current.result) void next();
    else grade();
  });

  useEffect(() => {
    if (!focus || phase === "done" || phase === "bridge") return;
    if (!keyOwner) keyOwner = playerId;
    function claim(event: Event) {
      keyOwner = (event as CustomEvent<string>).detail;
    }
    function takeOver() {
      if (!keyOwner) keyOwner = playerId;
    }
    function onKey(event: KeyboardEvent) {
      if (document.querySelector("dialog[open]") || keyOwner !== playerId || event.defaultPrevented) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, button, a, [contenteditable]")) return;
      const now = live.current;
      if (now.pending || now.phase === "done" || now.phase === "bridge") return;
      const currentList = now.phase === "check" ? now.checkpoint : now.activities;
      const current = currentList[now.index];
      if (!current) return;
      if ((event.key === " " || event.key === "Enter") && !event.repeat) {
        event.preventDefault();
        handleAnswerKey();
      }
      if (!now.result && (current.type === "choice" || current.type === "listen") && /^[1-4]$/.test(event.key)) {
        const option = Number(event.key) - 1;
        if (option < current.options.length) setDraft(String(option));
      }
    }
    window.addEventListener("ranh-arm", claim);
    window.addEventListener("ranh-release", takeOver);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("ranh-arm", claim);
      window.removeEventListener("ranh-release", takeOver);
      window.removeEventListener("keydown", onKey);
      if (keyOwner === playerId) {
        keyOwner = null;
        window.dispatchEvent(new Event("ranh-release"));
      }
    };
  }, [focus, phase, playerId]);

  if (phase === "bridge") {
    return (
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Kiểm tra cuối bài</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          {checkpoint.length} câu. Đạt 80% thì bài sau được mở trên lộ trình có thứ tự. Bạn xem đáp án ngay sau mỗi câu.
        </p>
        <button
          className={`${buttonClass} mt-4`}
          onClick={() => {
            setPhase("check");
            setIndex(0);
            setDraft("");
            setResult(null);
            resetClock();
          }}
          type="button"
        >
          Bắt đầu
        </button>
      </section>
    );
  }

  if (phase === "done") {
    const resultCount = summary ?? tally;
    const percent = resultCount.total ? Math.round(resultCount.correct * 100 / resultCount.total) : 0;
    const wrong = resultCount.total - resultCount.correct;
    return (
      <section className={`${panelClass} ${summary?.passed || (!summary && tally.total > 0 && !tally.miss) ? "ring-2 ring-ok/50" : summary ? "ring-2 ring-amber/40" : ""}`}>
        {percent>=80&&<div className="pilot-win"><Pilot/><Sparkles/></div>}
        <div className="result-overview">
          <div className="goal-ring" style={{background:`conic-gradient(var(--color-teal) ${percent}%, var(--color-foam) 0)`}}>
            <span>{percent}%</span>
          </div>
          <div>
            <p className="eyebrow text-muted">{summary ? "Kết quả kiểm tra" : "Kết quả lượt luyện"}</p>
            <h2 className="mt-1 font-serif text-2xl">{summary ? (summary.passed ? "Đã đạt yêu cầu" : "Chưa đạt 80%") : "Hoàn thành lượt luyện"}</h2>
          </div>
        </div>
        {error && <p role="alert" className="text-warn">{error}</p>}
        {summary ? (
          <p className="mt-2 text-sm leading-6">
            {summary.correct}/{summary.total} câu đúng, {summary.score}%. {summary.passed ? "Bài tiếp theo đã mở nếu lộ trình này đi lần lượt." : "Làm lại khi bạn muốn. Bài sau vẫn khóa cho đến khi đạt."}
          </p>
        ) : (
          <div className="mt-2 grid gap-2 text-sm leading-6">
            <p>
              Đúng {tally.correct}/{tally.total} câu.
            </p>
            <p>{tally.miss ? `Chỗ vừa vướng: ${tally.miss}` : "Không vướng câu nào trong phần luyện."}</p>
            {wrong>0 && !error && <p className="text-muted">Bạn có thể ôn lại trong phần Sửa câu sai.</p>}
          </div>
        )}
        {summary?.details.some((item) => !item.correct && item.explain) ? (
          <p className="mt-2 text-sm leading-6">Chỗ vừa vướng: {summary.details.find((item) => !item.correct && item.explain)?.explain}</p>
        ) : null}
        {summary?.details.length ? (
          <ul className="mt-4 grid gap-2 text-sm">
            {summary.details.map((item, itemIndex) => (
              <li key={`${item.expected}-${itemIndex}`} className={`rounded-2xl px-3 py-2 ${item.correct ? "feedback-pop answer-ok bg-ok-soft text-ok" : "feedback-shake answer-bad bg-bad-soft text-bad"}`}>
                {item.correct ? "Đúng" : `Chưa đúng. Đáp án: ${item.expected}`}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {wrong>0 && <Link className={quietClass} href="/on-tap?mode=errors"><StudyIcon name="repair"/>Sửa câu sai</Link>}
          <Link className={buttonClass} href="/hom-nay">
            Về hôm nay
          </Link>
          <Link className={quietClass} href="/lo-trinh">
            Lộ trình
          </Link>
          {summary && !summary.passed ? (
            <button
              className={quietClass}
              onClick={() => {
                setError("");
                setPhase("check");
                setIndex(0);
                setDraft("");
                setResult(null);
                setAnswers({});
                setSummary(null);
                resetClock();
              }}
              type="button"
            >
              Làm lại
            </button>
          ) : null}
        </div>
      </section>
    );
  }

  if (!activity) return null;

  return (
    <section
      className="study-stage study-card"
      onPointerDown={() => {
        onEngage?.();
        keyOwner = playerId;
        window.dispatchEvent(new CustomEvent("ranh-arm", { detail: playerId }));
      }}
    >
      <FocusMode active={focus} />
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{phase === "check" ? "Kiểm tra bài" : "Luyện"}</p>
        <div className="flex items-center"><SoundToggle />{phase==="practice" && <button type="button" disabled={pending} onClick={pausePractice} className="exit-lesson"><StudyIcon name="pause" size={16}/>Tạm dừng</button>}</div>
      </div>
      <ProgressBar label={`Câu ${index+1} / ${list.length} · Còn ${left} câu`} value={list.length ? Math.round(((index+(result?1:0)) / list.length) * 100) : 0} />
      {result&&<div className="sky-feedback" role="status" key={"feedback-"+activity.id} data-hit={result.correct}>{result.correct?<><Sparkles/>{combo>1?combo+" câu đúng liên tiếp!":"Chính xác!"}</>:"Cùng xem lại câu này nhé."}</div>}
      <div className="mt-4" key={activity.id}>
        <AnswerForm
          key={`${phase}-${activity.id}`}
          activity={activity}
          accent={accent}
          locked={Boolean(result) || pending}
          onChange={setDraft}
          result={result}
          value={draft}
        />
      </div>
      {owner && unitId && phase === "practice" && !result && <PracticeDraft ref={draftHandle} key={activity.id} owner={owner} unit={unitId} ids={activities.map(a=>a.id)} index={index} draft={draft} revision={revision} setDraft={setDraft} />}
      {error ? <p className="mt-3 text-sm text-warn">{error}</p> : null}
      <div className="mt-4 flex gap-2">
        {result ? (
          <button className={`${buttonClass} min-h-14 w-full text-lg`} disabled={pending} onClick={() => void next()} type="button">
            {index >= list.length - 1 ? "Xong" : "Câu tiếp"} <StudyIcon name={index >= list.length-1 ? "medal" : "arrow"}/>
          </button>
        ) : (
          <button className={`${buttonClass} min-h-14 w-full text-lg`} disabled={pending || !draft.trim()} onClick={grade} type="button">
            <StudyIcon name="check"/> {pending ? "Đang lưu…" : "Chấm"}
          </button>
        )}
      </div>
      <p className="mt-3 hidden text-xs text-muted md:block">Phím cách để chấm hoặc sang câu. Phím 1–4 chọn đáp án trắc nghiệm.</p>
    </section>
  );
}
