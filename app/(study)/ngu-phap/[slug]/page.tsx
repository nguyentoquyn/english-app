import { notFound } from "next/navigation";
import { Player } from "@/components/player";
import { grammarBySlug } from "@/content/course";
import { drillsFor } from "@/content/drills";
import { grammarMeta } from "@/content/grammar-meta";
import { accentOf } from "@/lib/study";
import { requireLearner } from "@/lib/session";

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => ({ title: grammarBySlug.get(slug)?.titleVi ?? "Ngữ pháp" }));
}

export default async function GrammarArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = grammarBySlug.get(slug);
  if (!article) notFound();
  const user = await requireLearner();
  const meta = grammarMeta[article.slug];
  const fixes = drillsFor(article.slug);
  const accent = accentOf(user.profile.accent);
  return (
    <div className="grid gap-4">
      <div className="study-quiet grid gap-4">
      <div>
        <p className="text-sm text-muted">{article.level}</p>
        <h1 className="mt-1 font-serif text-4xl">{article.titleVi}</h1>
        <p className="text-sm text-muted">{article.titleEn}</p>
        <p className="mt-3 text-sm leading-6">{article.summary}</p>
      </div>
      {meta ? (
        <section className="rounded-3xl border border-line bg-card p-4 text-sm leading-6">
          <p className="font-semibold">Công thức</p>
          <p className="mt-1">{meta.formula}</p>
          <p className="mt-3 font-semibold">Dấu hiệu nhận ra</p>
          <ul className="mt-1 list-disc pl-5">
            {meta.signals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {article.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-sm leading-7">
          {paragraph}
        </p>
      ))}
      <ul className="grid gap-2 text-sm">
        {article.examples.map((example) => (
          <li key={example.en}>
            <p>{example.en}</p>
            <p className="text-muted">{example.vi}</p>
          </li>
        ))}
      </ul>
      <section className="rounded-3xl border border-line bg-clay/60 p-4 text-sm leading-6">
        <p className="font-semibold">Lỗi hay gặp</p>
        <p className="mt-1 line-through">{article.mistake.wrong}</p>
        <p>{article.mistake.right}</p>
        <p className="mt-1 text-muted">{article.mistake.why}</p>
      </section>
      </div>
      <Player activities={article.exercises} accent={accent} />
      {fixes.length ? (
        <div className="grid gap-2">
          <h2 className="font-serif text-2xl">Sửa câu</h2>
          <Player activities={fixes} accent={accent} />
        </div>
      ) : null}
    </div>
  );
}
