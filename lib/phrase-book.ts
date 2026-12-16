import samples from "@/mobile/android/app/src/main/assets/phrases.json";
export {samples};
export const normalize=(s:string)=>s.normalize("NFC").toLowerCase().replace(/[’']/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
export type Entry={en:string;vi:string;at:number;deleted:boolean;reviewed:number;level:number;due:number};
export function mergeBook(...books:Entry[][]){
 const map=new Map<string,Entry>();
 for(const b of books)for(const row of b){
   const id=normalize(row.en),old=map.get(id);
   if(!id)throw Error("Empty phrase");
   if(!old){map.set(id,row);continue}
   const a=old.at>row.at||old.at===row.at&&
     (old.deleted!==row.deleted?old.deleted:old.vi+"\n"+old.en>=row.vi+"\n"+row.en)?old:row;
   const r=old.reviewed>row.reviewed||old.reviewed===row.reviewed&&
     (old.due!==row.due?old.due<row.due:old.level<=row.level)?old:row;
   map.set(id,{...a,reviewed:r.reviewed,due:r.due,level:r.level});
 }
 return Array.from(map.values());
}
export function readBook(key:string):Entry[]{
 const data=localStorage.getItem(key+"-v2");
 if(data)return JSON.parse(data);
 const rows:{en:string;vi:string}[]=JSON.parse(localStorage.getItem(key)??"[]");
 const reviews=JSON.parse(localStorage.getItem(key+"-review")??"{}");
 const book=mergeBook([...rows,...samples].map(({en,vi})=>{
   const r=reviews["en:"+normalize(en)];
   return {en,vi,at:0,deleted:false,reviewed:r?1:0,due:r?.due??0,level:r?.level??0};
 }));
 localStorage.setItem(key+"-v2",JSON.stringify(book));
 return book;
}
export function persistBook(key:string,delta:Entry[]){
 const next=mergeBook(readBook(key),delta);
 localStorage.setItem(key+"-v2",JSON.stringify(next));
 return next;
}
