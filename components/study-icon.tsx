// Each glyph uses a tinted silhouette and an independently animated detail.
const glyphs = {
  home:["M3 10 12 3l9 7v9q0 2-2 2H5q-2 0-2-2Z","M9 21v-7h6v7M10 9h4"],
  path:["M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2Z","M9 3v6m6 6v6M6 15q3-7 6-4t6-3"],
  cards:["M4 5h12v16H4zM8 5V2h12v15h-4","M10 9l1.2 2.7L14 13l-2.8 1.2L10 17l-1.2-2.8L6 13l2.8-1.3Z"],
  compass:["M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z","M17 7l-3 7-7 3 3-7Z"],
  person:["M3 21v-2c0-8 18-8 18 0v2Z","M16.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z"],
  chart:["M3 20V10h4v10zm7 0V4h4v16zm7 0V7h4v13Z","M2 21h20"],
  notebook:["M6 3h13q1 0 1 2v15H6q-2 0-2-2V5q0-2 2-2Z","M9 3v17m4-12h4m-4 4h3M2 7h4m-4 5h4m-4 5h4"],
  test:["M5 4h14v17H5Z","M9 2h6v4H9zM8 13l3 3 5-6"],
  flame:["M12 2c0 5-5 6-4 10-2-1-2-3-2-4C0 16 7 22 12 22S24 16 18 8c0 2-1 3-2 3 1-4-2-7-4-9Z","M10 19q-2-2 2-6 4 4 2 6"],
  target:["M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4","M12 12l8-8m-4 4V5l4-3v3h3l-3 3Z"],
  repair:["M4 9a9 9 0 1 1 1 9M4 4v5h5","M9 13l2 2 5-5"],
  video:["M3 4h18v16H3Z","M9 8v6l6-3ZM6 17h4m3 0h5"],
  audio:["M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v7H5q-2 0-2-2Zm18 0h-4v7h2q2 0 2-2Z","M10 13v3m2-6v9m2-7v5"],
  book:["M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Z","M12 6v14m3-10 4-1m-4 5 4-1"],
  grammar:["M3 4h18v14h-8l-5 4v-4H3Z","M8 14l4-7 4 7m-6-3h4"],
  voice:["M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0Z","M5 10a7 7 0 0 0 14 0m-7 7v4m-4 0h8"],
  write:["M4 16 17 3l4 4L8 20l-6 2Z","m14 6 4 4M4 16l4 4m5 1h8"],
  chat:["M2 5q0-2 2-2h16q2 0 2 2v11q0 2-2 2H9l-5 4v-4H2Z","M7 10h.1m4.9 0h.1m4.9 0h.1"],
  bolt:["M14 2 4 14h7l-1 8 10-12h-7Z","M4 5h3M17 19h3"],
  pin:["m9 3 12 12-5 1-3 4-9-9 4-3Z","m8 16-6 6M13 7l4-4 4 4-4 4"],
  folder:["M3 5h7l2 3h9v12H3Z","M3 12h18m-14 4h5"],
  speaker:["M3 9h4l6-5v16l-6-5H3Z","M16 9q3 3 0 6m3-9q6 6 0 12"],
  mute:["M3 9h4l6-5v16l-6-5H3Z","m17 10 5 5m0-5-5 5"],
  focus:["M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6","M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"],
  menu:["M3 4h18v16H3Z","M9 4v16m4-11h4m-4 5h4"],
  pause:["M4 4h6v16H4Z","M14 4h6v16h-6Z"],
  play:["M6 3v18l15-9Z","M2 7v10"],
  arrow:["M3 12h17","m14 5 7 7-7 7"],
  check:["M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z","m8 12 3 3 5-6"],
  cross:["M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z","m9 9 6 6m0-6-6 6"],
  sun:["M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z","M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"],
  hills:["M2 20 9 6l5 10 3-6 5 10Z","m6-1 5 1 3-4M15 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z"],
  moon:["M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z","m17 2 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"],
  clock:["M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 2h6","M12 7v6l4 2"],
  medal:["M8 14 6 22l6-3 6 3-2-8M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z","m12 5 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"],
  search:["M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z","m15 15 6 6M7 10q0-3 3-3"],
} as const;

export type IconName = keyof typeof glyphs;
const routes:Record<string,IconName> = {
  "hom-nay":"home","lo-trinh":"path","on-tap":"cards","kham-pha":"compass",them:"person",
  "tien-bo":"chart","so-tu":"notebook",toeic:"test",thi:"test","tu-vung":"cards","phu-de":"video",
  tam:"audio","doc-rieng":"book","ngu-phap":"grammar",noi:"voice",viet:"write","gia-su":"chat",
  luot:"bolt",kep:"pin","noi-dung":"folder",luyen:"target","xep-lop":"medal","bat-dau":"person",
  nghe:"audio",doc:"book",bai:"book",
};

export function StudyIcon({name,href="",size=22}:{name?:IconName;href?:string;size?:number}) {
  const key = name ?? (href.includes("mode=errors") ? "repair" : routes[href.replace(/^\//,"").split(/[/?]/)[0]]) ?? "compass";
  const [body,part]=glyphs[key];
  return <svg aria-hidden="true" className={"study-icon icon-"+key} viewBox="0 0 24 24" width={size} height={size}
    fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
    <path d={body} fill="currentColor" fillOpacity=".12"/>
    <path className="icon-part" d={part}/>
  </svg>;
}
