import { Library } from "@/components/skill-library";
import { requireLearner } from "@/lib/session";
import { passageById } from "@/content/readings";

export const metadata = {title:"Luyện đọc"};
export default async function Page(){
  await requireLearner();
  const rows = Array.from(passageById.values());
  return <Library title={metadata.title} items={rows.map(({id,titleVi,level})=>({href:"/doc/"+id,title:titleVi,level}))}/>;
}
