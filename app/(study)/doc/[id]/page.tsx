import { notFound } from "next/navigation";
import { Reader } from "@/components/reader";
import { passageById } from "@/content/readings";
import { accentOf, latestWpm, listMarks, passageWordStates } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => ({ title: passageById.get(id)?.titleVi ?? "Đọc" }));
}

export default async function ReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const passage = passageById.get(id);
  if (!passage) notFound();
  const user = await requireLearner();
  const previous = latestWpm(user.session.user.id, passage.id);
  return (
    <div className="grid gap-4">
      <div>
        <p className="text-sm text-muted">{passage.level}</p>
        <h1 className="mt-1 font-serif text-4xl">{passage.titleVi}</h1>
        <p className="text-sm text-muted">{passage.title}</p>
        <p className="mt-2 text-sm text-muted">Trên máy tính, bấm một từ để tra ngay bên cạnh. Trên điện thoại, giữ từ để mở tờ tra, chạm ra ngoài để đóng. Bôi đen đoạn để tô sáng.</p>
      </div>
      <Reader
        accent={accentOf(user.profile.accent)}
        marks={listMarks(user.session.user.id, passage.id).map((mark) => ({
          id: mark.id,
          kind: mark.kind,
          quote: mark.quote,
          body: mark.body,
        }))}
        passageId={passage.id}
        previous={previous?.wpm ?? null}
        questions={passage.questions}
        states={passageWordStates(user.session.user.id, passage.text)}
        text={passage.text}
      />
    </div>
  );
}
