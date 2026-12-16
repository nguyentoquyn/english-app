import { headers } from "next/headers";
import { Bookmarklet } from "@/components/bookmarklet";
import { KepSave } from "@/components/kep-save";
import { panelClass } from "@/components/ui";
import { findWord } from "@/content/lexicon";
import { POS_VI } from "@/lib/labels";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Kẹp từ" };

function clean(value: string, max: number) {
  return value.replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);
}

export default async function ClipperPage({
  searchParams,
}: {
  searchParams: Promise<{ word?: string; example?: string; source?: string }>;
}) {
  const query = await searchParams;
  const word = clean(query.word ?? "", 80);
  const example = clean(query.example ?? "", 180);
  const source = clean(query.source ?? "", 300);
  const header = await headers();
  const host = header.get("x-forwarded-host") ?? header.get("host") ?? "";
  const proto = header.get("x-forwarded-proto") === "https" ? "https" : "http";
  const origin = host ? `${proto}://${host}` : "";
  const known = word ? findWord(word) : null;
  const script = origin
    ? `javascript:(function(){var s=window.getSelection?String(window.getSelection()):"";s=s.replace(/\\s+/g," ").trim();if(!s){alert("Hãy bôi đen một từ.");return;}var word=(s.split(" ")[0]||"").replace(/[^A-Za-z'-]/g,"");if(!word){alert("Hãy bôi đen một từ tiếng Anh.");return;}location.href=${JSON.stringify(origin)}+"/kep?word="+encodeURIComponent(word)+"&example="+encodeURIComponent(s.slice(0,180))+"&source="+encodeURIComponent(String(location.href).slice(0,300));})();`
    : "";

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Kẹp từ</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Kéo nút Kẹp từ vào thanh dấu trang. Khi đang đọc trên máy tính, bôi đen một từ rồi bấm dấu trang đó. Trang này mở lại trên chính app và đưa từ vào hàng ôn. Trình duyệt phải đang đăng nhập Wiuedu. Nút không mở sang trang khác.
        </p>
      </div>
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Dấu trang</h2>
        {script ? (
          <>
            <p className="mt-2 text-sm text-muted">Kéo nút này lên thanh dấu trang của trình duyệt. Nếu kéo không được, sao chép đoạn bên dưới và tạo dấu trang thủ công.</p>
            <div className="mt-4">
              <Bookmarklet script={script} />
            </div>
            <textarea className="mt-4 min-h-28 w-full rounded-2xl border border-line bg-paper p-3 text-xs" readOnly value={script} />
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">Mở app bằng đúng địa chỉ đang chạy rồi tải lại trang này để lấy nút kẹp.</p>
        )}
      </section>
      {word ? (
        <section className={panelClass}>
          <h2 className="font-serif text-2xl">{known?.word ?? word}</h2>
          {known ? (
            <p className="mt-2 text-sm text-muted">
              {known.ipa ? <span className="ipa">/{known.ipa}/ · </span> : null}
              {POS_VI[known.pos] ?? known.pos} · {known.vi}
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted">Sổ gốc chưa có từ này. Lưu vẫn đưa vào hàng ôn với nghĩa tạm.</p>
          )}
          {example ? <p className="mt-3 text-sm leading-6">{example}</p> : null}
          {source ? <p className="mt-2 break-all text-xs text-muted">{source}</p> : null}
          <div className="mt-4">
            <KepSave
              ipa={known?.ipa ?? ""}
              pos={known?.pos ?? ""}
              sentence={example || known?.example || word}
              source={source}
              vi={known?.vi ?? ""}
              word={known?.word ?? word}
            />
          </div>
        </section>
      ) : (
        <p className="text-sm text-muted">Chưa có từ nào được gửi sang. Bôi đen trên trang tiếng Anh rồi dùng dấu trang.</p>
      )}
    </div>
  );
}
