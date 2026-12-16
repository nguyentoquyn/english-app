"use client";
import {QuickLaunch} from "./quick-launch";
import {SessionBar} from "./daily-session";
import { StudyIcon } from "@/components/study-icon";

import { StudySpace } from "./study-space";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { SoundToggle } from "@/components/sound-toggle";
import { SyncChip } from "@/components/sync-chip";
import { MascotMark } from "@/components/mascot";

const links = [
  ["/hom-nay","Hôm nay"], ["/lo-trinh","Lộ trình"], ["/on-tap","Ôn tập"],
  ["/kham-pha","Khám phá"], ["/them","Cá nhân"],
];
const shortcuts = [["/tien-bo","Tiến bộ"],["/so-tu","Sổ từ"],["/toeic","TOEIC"],["/thi","Thi thử"]];

function section(path:string) {
  const root = "/" + path.split("/")[1];
  if (["/tu-vung","/so-tu","/luot"].includes(root)) return "/on-tap";
  if (["/bai","/xep-lop"].includes(root)) return "/lo-trinh";
  if (["/tien-bo","/bat-dau","/noi-dung"].includes(root)) return "/them";
  return links.some(([href])=>href===root) ? root : "/kham-pha";
}

export function Shell({name,path,owner,minutes,prefetch=true,children}:{
  name:string;path:string;owner:string;minutes:number;prefetch?:boolean;children:React.ReactNode;
}) {
  const route = usePathname() || path;
  const selected = section(route);
  return <div className="app-frame min-h-dvh">
    <a href="#study-main" className="skip-study">Đến nội dung</a>
    <header className="app-chrome workspace-nav">
      <Link href="/hom-nay" className="wiu-brand"><MascotMark/>Wiuedu</Link>
      <nav aria-label="Điều hướng chính" className="workspace-links">
        {links.map(([href,label])=><Link key={href} href={href} prefetch={prefetch ? undefined : false}
          aria-current={selected===href ? (route===href ? "page" : "location") : undefined}>
          <StudyIcon href={href} size={24}/><span>{label}</span>
        </Link>)}
      </nav>
      <nav aria-label="Truy cập nhanh" className="workspace-shortcuts">
        <p>Lối tắt</p>
        {shortcuts.map(([href,label])=><Link key={href} href={href} aria-current={route===href?"page":undefined}><StudyIcon href={href} size={20}/>{label}</Link>)}
      </nav>
      <div className="workspace-user">
        <Link href="/them" className="truncate font-semibold">{name}</Link>
        <SoundToggle/><SyncChip/>
      </div>
    </header>
    <main id="study-main" tabIndex={-1} className="workspace-main">
      <StudySpace owner={owner} minutes={minutes}/>
      <QuickLaunch key={"launch"+owner} owner={owner}/>
      <SessionBar key={owner} owner={owner}/>
      <ViewTransition default="none" enter="stage-fade" exit="stage-fade">
        <div className="study-view" data-area={route.split("/")[1]} key={route}>{children}</div>
      </ViewTransition>
    </main>
  </div>;
}

