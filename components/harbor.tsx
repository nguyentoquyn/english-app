export function Harbor(){
 return <svg aria-hidden="true" className="port-art" viewBox="0 0 620 390" preserveAspectRatio="xMaxYMax slice">
  <defs>
   <linearGradient id="evening" x2="0" y2="1"><stop stopColor="#75c7d5"/><stop offset=".62" stopColor="#ffe1ad"/><stop offset="1" stopColor="#ffad74"/></linearGradient>
   <linearGradient id="bay" x2="0" y2="1"><stop stopColor="#63b9b2"/><stop offset="1" stopColor="#176678"/></linearGradient>
  </defs>
  <path fill="url(#evening)" d="M0 0H620V390H0Z"/>
  <circle cx="402" cy="156" r="108" fill="#fff2bd" opacity=".25"/><circle cx="402" cy="156" r="76" fill="#fff3c6"/>
  <g className="clouds" fill="#fff9e5" opacity=".83">
   <path d="M127 94q10-19 36-14q35-53 79 0q21-6 42 14Z"/>
   <path d="M458 62q8-15 28-12q32-40 60 1q18-3 36 11Z"/>
  </g>
  <path fill="#87a89e" d="M0 242V146Q95 60 213 187Q265 141 322 196L408 239L576 160L620 183V244Z"/>
  <path fill="#508d89" d="M0 250V180Q111 120 215 212T378 243Q507 188 620 185V258Z"/>
  <path fill="url(#bay)" d="M0 237H620V390H0Z"/>
  {Array.from({length:15},(_,i)=><path key={i} d={`M${370+(i*17)%44} ${244+i*8}h${15+(i*11)%48}`} stroke="#ffe59b" opacity={.88-i*.045} strokeWidth="4" strokeLinecap="round"/>)}
  <path fill="#255964" d="M620 202Q547 199 517 225L436 247L620 262Z"/>
  <g transform="translate(526 93)">
   <path fill="#fff4d9" d="M-15 51H16L32 137H-29Z"/><path fill="#ec7356" d="M-18 70H20L24 94H-22Z"/>
   <path fill="#143c4b" d="M-25 44H26V53H-25ZM-16 17H17V44H-16Z"/><path fill="#ffd469" d="M-11 22H12V40H-11Z"/>
   <path fill="#da543e" d="M-23 18L0 0L23 18Z"/><path stroke="#194251" strokeWidth="4" d="M0 0V-10M0 30V44M0 108V125"/>
  </g>
  <g className="boat" transform="translate(307 274)">
   <path d="M-46 0H53L33 15H-26Z" fill="#15394b"/><path d="M0-95V-6H-41Z" fill="#fff8da"/><path d="M6-77V-6H46Z" fill="#ef8056"/>
   <path d="M-50 22H49M-21 31H24" stroke="#d7f4e1" strokeWidth="3" strokeLinecap="round"/>
  </g>
  <g fill="none" stroke="#204252" strokeWidth="3" strokeLinecap="round"><path d="M327 79q11-4 16 5q5-10 15-10M369 55q8-2 12 5q4-8 11-8M447 106q8-2 10 4q5-9 14-8"/></g>
  <path fill="#164952" d="M0 200Q70 185 182 323L303 390H0ZM620 260L479 341L368 390H620Z"/>
  {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${435+i*43} ${341-i*14+(i%2)*16})`}>
   <path d="M0 4L20-14L40 4V64H0Z" fill={["#efb466","#fff0cf","#ed8060"][i%3]}/>
   <path d="M-4 5L20-16L44 5" fill="none" stroke="#963f38" strokeWidth="6"/>
   <path d="M8 13H15V25H8ZM25 13H32V25H25ZM14 35H26V64H14Z" fill="#225062"/>
  </g>)}
 </svg>
}