// Original architectural illustrations, not photographs of the example listings.
export function Dakar({variant = 0}: {variant?: number}) {
  const floors = variant % 3
  return <svg aria-hidden="true" viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice">
    <rect width="600" height="460" fill="var(--sky)"/>
    <circle cx={145 + variant % 4 * 40} cy="134" r="71" fill="var(--sun)"/>
    <path d="M0 260l80 -29 40 4 90 39H0" fill="var(--haze)"/>
    <path d="M0 268H600V460H0" fill="var(--sea)"/>
    <path d="M0 301h105m-42 12h104M0 337h133m-67 18h200M15 283h40" stroke="var(--cream)" strokeWidth="2"/>
    <path d="M0 412L600 328V460H0" fill="var(--sand)"/>
    <g transform={variant % 2 ? 'translate(600 0) scale(-1 1)' : undefined}>
      <path d="M222 383V211L446 158V361" fill="var(--sand)"/>
      <path d="M446 158l154 53v172l-154 -22" fill="var(--clay)"/>
      {Array.from({length: floors + 2}, (_,i) =>
        <g key={i} transform={'translate(0 '+(i * -96)+')'}>
          <path d="M246 380v-90l188 -26v100" fill="var(--shade)"/>
          {[260,302,344,386].map(x=><path key={x} d={'M'+x+' 382v-108'} stroke="var(--sand)" strokeWidth="5"/>)}
          <path d="M204 307v-25l252 -43v31" fill="var(--cream)"/>
          <path d="M456 239l144 41v24l-144 -34" fill="var(--clay)"/>
          <path d="M475 354v-65l96 20v54" fill="var(--shade)"/>
          {Array.from({length:10},(_,j)=><path key={j} d={'M'+(480+j*10)+' '+(288+j*2)+'v71'} stroke="var(--wood)" strokeWidth="5"/>)}
        </g>)}
      <path d="M177 395l272 -37 151 17v19l-153 -13 -270 27Z" fill="var(--cream)"/>
      <path d="M113 435l341 -41 146 11 -252 55H0" fill="var(--sea)"/>
      <path d="M126 439l318 -39m-234 54 238 -34" stroke="var(--cream)" strokeWidth="3"/>
      <g fill="var(--leaf)" transform={'translate('+(92+variant%3*20)+' 188)'}>
        <path d="M-48 260Q25 130 0 0Q48 113 -22 260Z"/>
        {[-112,-76,-43,-10,26,63,100,138].map(a=>
          <path key={a} transform={'rotate('+a+')'} d="M0 0Q49 -74 127 -9Q75 -28 51 -5L61 -20 35 -4 42 -16Z"/>)}
      </g>
      <path fill="var(--leaf)" d="M600 460H455q5 -20 53 -32l-48 -22 77 8q-43 -39 -42 -63l63 50q-10 -76 3 -100l15 89 24 -45Z"/>
    </g>
    <path d="M202 60q11 -3 17 6q6 -12 16 -11m10 34q8 -3 13 3q3 -8 12 -8" fill="none" stroke="var(--shade)" strokeWidth="3"/>
  </svg>
}
