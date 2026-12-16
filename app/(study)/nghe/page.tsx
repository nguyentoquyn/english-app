import { Library } from "@/components/skill-library";
import { requireLearner } from "@/lib/session";
import { units } from "@/content/course";

export const metadata = {title:"Luyện nghe"};
export default async function Page(){
  await requireLearner();
  const rows = units.filter(u=>u.dialogue.length || [...u.activities,...u.checkpoint].some(a=>"say" in a && a.say));
  return <Library title={metadata.title} items={rows.map(({id,titleVi,level})=>({href:"/nghe/"+id,title:titleVi,level}))}/>;
}
