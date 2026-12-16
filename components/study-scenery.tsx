export function Scenery() {
  return <svg className="study-scenery" aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
    <g className="sky-light">
      <circle cx="963" cy="163" r="133" fill="currentColor" opacity=".08"/>
      <circle cx="963" cy="163" r="98" fill="currentColor" opacity=".16"/>
      <circle cx="963" cy="163" r="70" fill="currentColor"/>
    </g>
    <g className="sky-cloud" fill="white" opacity=".32">
      <path d="M60 132q3-22 43-24 22-68 84-22 37-10 45 22 32 0 49 24Z"/>
      <path d="M764 208q5-18 48-20 23-55 67-16 22-5 32 17 48 2 51 19Z"/>
      <path d="M1030 83q13-18 32-14 23-43 56 0 23-2 37 14Z"/>
    </g>
    <g className="sky-stars" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      {[[1130,166],[816,86],[698,151],[325,65],[215,197],[70,59],[517,130]].map(([x,y])=>
        <path key={x} d={`M${x} ${y-7}v14m-6-7h12`}/>)}
    </g>
    <path fill="var(--ridge)" d="M0 305 130 166l111 104 59-42 209 155 167-89 118 36 84-96 61 65 133-110 128 105v306H0Z"/>
    <path fill="white" opacity=".35" d="m73 227 57-61 67 63-45-22-15 18-16-23ZM1012 239l60-50 59 48-49-20-16 15-11-16Z"/>
    <path fill="var(--hill)" d="M0 259q160 21 380 159T839 383q201-114 361-91v308H0Z"/>
    <path fill="var(--water)" d="M0 432h1200v168H0Z"/>
    <g className="sky-ripples" fill="none" stroke="white" opacity=".38" strokeWidth="4" strokeLinecap="round">
      <path d="M851 451h151m-183 14h80m36 0h43m-107 21h73m-121 22h85M228 466h127m-58 19h88"/>
    </g>
    <g fill="var(--forest)">
      <path d="M0 377Q175 427 441 600H0ZM1200 353q-152 90-451 247h451Z"/>
      {[[45,424,1.25],[102,440,.86],[163,478,1.05],[233,520,.8],[294,546,.48],[1164,401,1.4],[1105,440,1],[1059,469,.58],[1002,500,.87],[936,535,.5],[885,564,.38]].map(([x,y,s])=>
        <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-5 0v-35h-37l24-41h-14l24-44h-11L0-171l22 51H11l23 44H20l24 41H5V0Z"/>)}
    </g>
  </svg>;
}
