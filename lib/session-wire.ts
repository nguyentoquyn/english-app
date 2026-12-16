import type {Session} from "./daily-plan";

export type Wire={id:string;started:number;position:number;done:boolean;tasks:string;lesson:string;title:string};
const routes:Record<string,[string,string]>={
  listen:["/nghe","Nghe ý chính"],read:["/doc","Đọc lấy ý chính"],sound:["/noi","Luyện nói"],
  write:["/viet","Viết lại"],cards:["/on-tap","Ôn từ"],errors:["/on-tap?mode=errors","Sửa câu sai"],
  words:["/tu-vung","Từ vựng"]
};

export function encodePlan(session:Session,previous?:Wire):Wire{
  const lesson=session.steps.find(s=>s.url.startsWith("/bai/"));
  const tasks=session.steps.map(s=>{
    const path=s.url.split("?")[0];
    const kind=path.startsWith("/bai/")?"lesson":s.url.includes("mode=errors")?"errors":
      path==="/luyen"?"skill-"+s.url.split("skill=")[1]:
      Object.keys(routes).find(k=>routes[k][0]===path)??"read";
    return kind+":"+s.minutes;
  }).join(",");
  return {id:previous?.id??crypto.randomUUID(),started:previous?.started??Date.now(),done:false,
    position:session.index,tasks,lesson:lesson?.url.split("/")[2].split("#")[0]??"",title:lesson?.title??""};
}

export function decodePlan(p:Wire):Session{
  return {index:p.position,steps:p.tasks.split(",").map(task=>{
    const [kind,n]=task.split(":");
    const [path,title]=kind==="lesson"?["/bai/"+p.lesson+"#luyen",p.title]:kind.startsWith("skill-")?
      ["/luyen?skill="+kind.slice(6),"Củng cố kỹ năng"]:routes[kind];
    const url=kind==="cards"?path+"?budget="+n:kind==="errors"?path+"&budget="+n:path;
    return {url,title,minutes:Number(n),hint:"Tiếp tục phiên đã lưu · "+n+" phút"};
  })};
}

export function newer(a:Wire,b:Wire){
  if(a.id===b.id) return a.done!==b.done?a.done:a.position>b.position;
  return a.started!==b.started?a.started>b.started:a.id>b.id;
}
