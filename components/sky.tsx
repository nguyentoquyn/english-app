import type {CSSProperties} from "react";

export function Pilot(){
 return <svg className="sky-pilot" viewBox="0 0 220 208" aria-hidden="true">
  <g strokeLinejoin="round" strokeLinecap="round">
   <path fill="#ff8648" d="M108 140Q164 147 193 116L189 135L209 141Q160 163 108 147Z"/>
   <path fill="#ffba32" d="M70 171q-24 14-10 22 31 10 41-9l-1-12m47 0q24 14 10 22-31 10-41-9l1-12"/>
   <path fill="#09597b" d="M61 100Q9 109 9 149Q35 160 66 136Z"/>
   <path className="pilot-wave" fill="#087d90" d="M151 106Q183 110 200 69Q226 71 202 122Q182 148 153 133Z"/>
   <rect x="47" y="71" width="125" height="116" rx="54" fill="#096885"/>
   <ellipse cx="109" cy="145" rx="46" ry="38" fill="#fffcdf"/>
   <path d="M50 124Q107 157 168 122" stroke="#ef583d" strokeWidth="16" fill="none"/>
   <path d="M50 120Q107 153 168 118" stroke="#ff9961" strokeWidth="5" fill="none"/>
   <rect x="31" y="19" width="156" height="115" rx="54" fill="#079e9e"/>
   <path fill="#20c4b3" d="M41 57Q55 12 106 18Q76 3 106 5Q123 6 127 19Q168 19 178 53Q109 35 41 57"/>
   <path fill="#fffbed" d="M109 70C85 42 43 60 44 92C44 144 173 144 174 92C175 60 134 42 109 70"/>
   {[78,140].map(x=><g key={x}>
    <g className="pilot-blink"><ellipse cx={x} cy="90" rx="11" ry="15" fill="#14334e"/><circle cx={x+3} cy="84" r="4" fill="white"/></g>
    <ellipse cx={x+(x===78?-14:14)} cy="108" rx="10" ry="5" fill="#ffac8e"/>
    <rect x={x-27} y="16" width="54" height="38" rx="18" fill="#225077" stroke="#ffbd35" strokeWidth="7"/>
    <path d={`M${x-14} 37l10-10m-2 15 12-12`} stroke="#82deee" strokeWidth="5"/>
   </g>)}
   <path d="M93 103Q109 88 125 103Q110 126 93 103" fill="#ff9224"/><path d="M93 103Q109 87 125 103Q110 109 93 103" fill="#ffcf43"/>
  </g>
 </svg>
}
export function Sky(){
 return <div className="sky-scene" aria-hidden="true">
 <svg viewBox="0 0 580 450" preserveAspectRatio="xMidYMax slice">
  <circle cx="408" cy="154" r="128" fill="#fff" opacity=".23"/>
  <circle cx="408" cy="154" r="100" fill="#fff5bd"/>
  <g fill="white" className="sky-cloud">
   <path d="M28 161q-8-35 36-35 13-73 77-25 37-9 50 29 40-3 38 31Z"/>
   <path d="M416 201q0-31 44-32 25-67 79-20 46-4 60 52Z"/>
  </g>
  <path d="M0 331L157 186Q175 170 190 188L302 314 498 113Q511 101 526 114L622 225V450H0" fill="#84c9ed"/>
  <path d="M435 178L498 113Q511 101 526 114L576 172 533 155 509 179 485 155Z" fill="#fff"/>
  <path d="M0 397Q146 240 303 321T580 250V450H0" fill="#20b3aa"/>
  <path d="M0 400Q165 275 311 369Q442 414 580 319V450H0" fill="#72df92"/>
  <path d="M36 450Q217 314 427 396L580 425V450" fill="#b4ee76"/>
  <path d="M106 275Q-45 146 143 57Q224 20 311 62" stroke="#fff" strokeWidth="5" strokeDasharray="8 13" strokeLinecap="round" fill="none"/>
  <path fill="#ff8648" d="M281 43L355 76 300 75 297 96Z"/><path fill="#ffcb51" d="M281 43L355 76 306 66Z"/>
  <ellipse cx="317" cy="395" rx="105" ry="15" fill="#39a876" opacity=".45"/>
 </svg>
 <Pilot/>
 </div>
}
export function Sparkles(){
 return <span className="sky-burst" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{"--angle":i*137+"deg","--reach":(70+i%5*23)+"px","--delay":(i%4)*35+"ms"} as CSSProperties}/>)}</span>
}
