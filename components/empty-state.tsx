import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { buttonClass, panelClass } from "@/components/ui";

export function EmptyState({
  title,
  body,
  href,
  action,
}: {
  title: string;
  body: string;
  href: string;
  action: string;
}) {
  return (
    <section className={panelClass}>
      <Mascot line={body} />
      <h2 className="mt-4 font-serif text-2xl">{title}</h2>
      <Link className={`${buttonClass} mt-4`} href={href}>
        {action}
      </Link>
    </section>
  );
}
