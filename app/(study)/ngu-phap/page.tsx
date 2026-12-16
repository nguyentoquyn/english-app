import Link from "next/link";
import { grammars } from "@/content/course";
import { LEVELS } from "@/content/types";

export const metadata = { title: "Ngữ pháp" };

export default function GrammarPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-serif text-4xl">Ngữ pháp</h1>
        <p className="mt-2 text-sm leading-6 text-muted">Mỗi bài là một điểm, một lỗi hay gặp, rồi vài câu luyện.</p>
      </div>
      {LEVELS.map((level) => {
        const articles = grammars.filter((article) => article.level === level);
        if (!articles.length) return null;
        return (
          <section key={level} className="grid gap-1">
            <h2 className="font-serif text-2xl">{level}</h2>
            <ul>
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/ngu-phap/${article.slug}`} className="flex min-h-11 items-center gap-2 text-sm">
                    <span className="w-8 shrink-0 font-semibold text-teal">{article.level}</span>
                    <span className="min-w-0 whitespace-normal leading-relaxed">
                      <span className="font-semibold">{article.titleVi}</span>
                      <span className="text-muted"> · {article.titleEn}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
