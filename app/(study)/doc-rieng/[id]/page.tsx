import { notFound } from "next/navigation";
import { Reader } from "@/components/reader";
import { accentOf, getDoc, listMarks, passageWordStates } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Bài đọc riêng" };

export default async function PrivateReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireLearner();
  const doc = getDoc(user.session.user.id, id);
  if (!doc) notFound();
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="font-serif text-4xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-muted">Bấm hoặc giữ một từ để tra. Màu dựa trên sổ từ của bạn.</p>
      </div>
      <Reader
        accent={accentOf(user.profile.accent)}
        marks={listMarks(user.session.user.id, doc.id).map((mark) => ({
          id: mark.id,
          kind: mark.kind,
          quote: mark.quote,
          body: mark.body,
        }))}
        passageId={doc.id}
        previous={null}
        questions={[]}
        states={passageWordStates(user.session.user.id, doc.body, true)}
        text={doc.body}
      />
    </div>
  );
}
