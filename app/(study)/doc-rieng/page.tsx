import Link from "next/link";
import { ImportReaderForm } from "@/components/import-reader-form";
import { RemoveButton } from "@/components/remove-button";
import { panelClass } from "@/components/ui";
import { listDocs } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Đọc file" };

const kindLabel: Record<string, string> = {
  pdf: "PDF",
  epub: "EPUB",
  url: "Bài báo",
  paste: "Đoạn dán",
};

export default async function ImportListPage() {
  const user = await requireLearner();
  const docs = listDocs(user.session.user.id);
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">Đọc file</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Tải PDF hoặc EPUB, dán một đoạn, hoặc đưa đường dẫn bài báo tiếng Anh. File tối đa 1,2 MB. PDF scan không có lớp chữ thì hãy dán nội dung. Từ đã thuộc để nguyên, từ đang ôn tô hổ phách, từ mới tô xanh nhạt theo sổ của bạn.
        </p>
      </div>
      <ImportReaderForm />
      <section className={panelClass}>
        <h2 className="font-serif text-2xl">Bài đã lưu</h2>
        {docs.length ? (
          <ul className="mt-3 grid gap-3">
            {docs.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between gap-3 text-sm">
                <Link href={`/doc-rieng/${doc.id}`}>
                  <span className="font-semibold">{doc.title}</span>
                  <span className="mt-1 block text-muted">{kindLabel[doc.kind] ?? doc.kind}</span>
                </Link>
                <RemoveButton id={doc.id} kind="doc" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">Chưa có bài riêng. Thêm một file hoặc dán đoạn ở trên.</p>
        )}
      </section>
    </div>
  );
}
