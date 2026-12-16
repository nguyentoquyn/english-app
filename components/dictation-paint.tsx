import { paintDictation } from "@/content/grade";

export function DictationPaint({ target, heard }: { target: string; heard: string }) {
  const paint = paintDictation(target, heard);
  if (!paint.typed.length && !paint.missing.length) return null;
  return (
    <div className="text-base leading-7">
      <p>
        {paint.typed.map((mark, index) => (
          <span
            key={`${mark.word}-${index}`}
            className={
              mark.kind === "ok"
                ? "text-ok"
                : mark.kind === "near"
                  ? "text-bad underline decoration-bad decoration-2"
                  : "text-muted line-through"
            }
          >
            {mark.word}{" "}
          </span>
        ))}
        {paint.missing.map((word, index) => (
          <span key={`miss-${word}-${index}`} className="mx-0.5 inline-block min-h-7 min-w-10 rounded-md bg-amber-soft px-2 align-middle" title={word}>
            {"\u00a0"}
          </span>
        ))}
      </p>
      <p className="text-sm text-muted">Xanh là đúng. Gạch chân đỏ là sai chính tả. Ô vàng là từ còn thiếu. Gạch ngang là từ thừa.</p>
    </div>
  );
}
