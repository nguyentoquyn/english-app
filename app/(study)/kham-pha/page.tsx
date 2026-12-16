import { ExploreCatalog } from "@/components/explore-catalog";
import { requireLearner } from "@/lib/session";

export const metadata = { title: "Khám phá" };

export default async function ExplorePage() {
  await requireLearner();
  return <ExploreCatalog/>;
}
