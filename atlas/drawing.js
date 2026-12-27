// Orthographic projection of a gear, two races and a stepped shaft.
// All dimensions are illustrative, not a part drawing.
function drawing(){
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const C='#242c32',W='#fff',O='#ff702c',q=.61,pi=Math.PI
  const path=(d,c='none',w=1,s=C)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const ring=(x,r,c='none',w=.9,y=0,s=C)=>`<ellipse cx="${x}" cy="${y}" rx="${q*r}" ry="${r}" fill="${c}" stroke-width="${w}" stroke="${s}"/>`
  function tube(x,r,l,face=W,side='url(#metal)'){
    const d=`M${x} ${-r}h${l}a${q*r} ${r} 0 0 1 0 ${2*r}h-${l}`
    return path(d,side,1.25)+ring(x,r,face,1.25)+ring(x+2,r,'none',.5)+
      rep(12,i=>{let a=pi*(.31+i*.016);return path(`M${x+r*q*Math.cos(a)} ${r*Math.sin(a)}h${l}`,'none',.37,'#333b4190')})+ring(x,r,face,1.2)
  }
  function bore(x,r,y=0,col='#dae0e2'){
    return ring(x,r,col,.95,y)+path(`M${x} ${y-r}a${r*q} ${r} 0 0 0 0 ${2*r}a${r*.43} ${r} 0 0 0 0 -${2*r}`,'#738089',.65)
  }
  function bearing(x,r,l){
    return tube(x,r,l)+ring(x,r-2)+ring(x,r-7,'#e6e9e9')+ring(x,r-10,'#636d73')+
    rep(14,i=>{
      let t=i*pi/7,R=r-18
      return ring(x+q*R*Math.cos(t),8.6,'url(#ball)',.9,R*Math.sin(t))
    })+ring(x,r-26,W,1.2)+ring(x,r-29)+ring(x,r-35)+bore(x,r-37)
  }
  function wheel(x,r,l,n){
    const p=[],pt=(r,a)=>[x+r*q*Math.cos(a),r*Math.sin(a)]
    for(let i=0;i<n;i++)for(let [k,h] of [[0,0],[.18,0],[.27,9],[.355,16],[.645,16],[.73,9],[.82,0]]){
      p.push(pt(r+h,(i+k)*2*pi/n))
    }
    const v=([a,b],z=0)=>[(a+z).toFixed(2),b.toFixed(2)].join(' ')
    const outline=z=>'M'+p.map(a=>v(a,z)).join('L')+'Z'
    const quads=p.map((a,i)=>{
      const b=p[(i+1)%p.length],s=Math.atan2(b[0]-a[0],b[1]-a[1])
      return {depth:a[0]+b[0],d:b[1]>a[1]?path(`M${v(a)}L${v(a,l)}L${v(b,l)}L${v(b)}Z`,s>.5?'#ffc199':s<-.45?'#ac4115':'#f46623',1):''}
    }).sort((a,b)=>a.depth-b.depth)
    return path(outline(l),'#ff833b')+quads.map(o=>o.d).join('')+path(outline(0),'#ff8545',1.45)+
      ring(x,r-6)+ring(x,r-9,'#c84916')+ring(x+3,r-12,'#ff9a5d')+
      rep(6,i=>{let t=i*pi/3+.31,R=r-32;return bore(x+q*R*Math.cos(t),13,R*Math.sin(t),'#fff7ed')})+
      tube(x-9,r-53,12,'#ff803c','#d85417')+ring(x-9,r-56)+bore(x-9,25)+
      path(`M${x-18} -21v-10h11v7`,'#ddd')
  }
  const part=(i,s,tip)=>`<a href="#t${i}" aria-label="${tip}"><title>${tip}</title><g>${s}</g></a>`
  const shaft=tube(-194,31,48)+tube(-205,40,14)+ring(-205,37)+tube(-222,29,17)+tube(-287,23,65)+
    ring(-287,20)+bore(-287,9)+ring(-287,5)+path('M-270 -17l8 -4h39l-7 4v6h-40Z','#fff')+path('M-270 -17h40l7 -4v5l-7 5','#c2c9cb')
  return `<svg class="drawing" viewBox="0 0 688 332" fill="none" stroke-linejoin="round" aria-label="传动轴、轴承与齿轮分解示意，点击零件阅读知识卡">
    <defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#d6dcde"/><stop offset=".22" stop-color="#fff"/><stop offset=".48" stop-color="#f3f5f5"/><stop offset=".78" stop-color="#b6bec3"/><stop offset="1" stop-color="#f8f9fa"/></linearGradient>
    <radialGradient id="ball" cx=".3" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".6" stop-color="#e6ebed"/><stop offset="1" stop-color="#606970"/></radialGradient></defs>
    <g transform="translate(340 171) rotate(-18)">
    <g stroke="#77828d" stroke-width=".65" opacity=".85"><path stroke-dasharray="16 3 3 3" d="M-350 0H355 M0 -165V165 M-116 -112V106 M165 -104V115 M-330 23H300M-330 -23H300"/>
    <path d="M-160 -63H-53M-160 63H-53M-27 -122H104M-27 122H126M121 -62H265M121 62H265"/>
    <g stroke-dasharray="4 4">${ring(18,137,'none',.55,0,'#839099')}${ring(-107,77,'none',.55,0,'#839099')}</g></g>
    ${part(9,tube(271,41,12)+ring(271,36)+bore(271,23)+rep(6,i=>ring(271+q*32*Math.cos(i*pi/3),2.5,'#333',.6,32*Math.sin(i*pi/3))),'螺纹连接与预紧')}
    ${part(8,bearing(165,62,30),'轴承布置与寿命')}
    ${part(10,tube(105,33,20)+bore(105,23),'公差配合与基准')}
    ${part(5,wheel(-13,103,48,28),'齿形、变位与强度')}
    ${part(8,bearing(-125,63,27),'轴承布置与寿命')}
    ${part(0,shaft,'自由体与力流')}
    </g>
    <g font-family="Consolas, monospace" font-size="12" fill="#465058" stroke="#53616b" stroke-width=".85">
    ${[[8,198,165,143,79,92,'01'],[5,311,99,263,25,219,'02'],[9,587,104,623,196,656,'03']].map(([id,x,y,a,b,c,n])=>`<a href="#t${id}"><path fill="none" d="M${x} ${y}L${a} ${b}H${c}"/><circle cx="${x}" cy="${y}" r="3" fill="#29323a"/><circle cx="${c}" cy="${b}" r="13" fill="#fff"/><text x="${c}" y="${b+4}" text-anchor="middle" stroke="none">${n}</text></a>`).join('')}
    </g></svg>`
}

function sketch(i){
  const gear=(x,y,r,n)=>`<g transform="translate(${x} ${y})"><polygon fill="#fff" points="${Array.from({length:n*4},(_,j)=>{
    const R=r-(j%4<2?0:4),t=2*Math.PI*j/(n*4)
    return [R*Math.cos(t),R*Math.sin(t)].join(',')
  }).join(' ')}"/><circle r="${r-8}"/><circle r="${r*.24}" fill="#ffebe0" stroke="#ed5b1b"/></g>`
  const orange='#ff641f'
  const d=[
  `<path fill="#fff" d="M9 32l45-20 25 6v5L68 28v8l11 3v5L34 65 9 58v-5l10-4v-9L9 37Z"/><path d="M9 32l25 6 45-20M34 38v6l-10-3v10l10 3v5L9 53M34 59l45-20M34 65v-6M34 44l34-16M24 51l44-20"/><path stroke="${orange}" stroke-width="2" d="M23 4v17l-4-5m4 5 4-5m37 50V51l-4 5m4-5 4 5"/>`,
  gear(33,39,25,14)+gear(65,18,17,10),
  `<g transform="rotate(-23 45 35)"><path fill="#edf0f1" d="M36 6h16a22 28 0 0 1 0 56H36Z"/><ellipse cx="36" cy="34" rx="22" ry="28" fill="#fff"/><ellipse cx="36" cy="34" rx="19" ry="24"/><ellipse cx="36" cy="34" rx="12" ry="15"/><ellipse cx="36" cy="34" rx="8" ry="11"/>${Array.from({length:12},(_,j)=>`<ellipse stroke="#e95b1b" cx="${36+15.4*Math.cos(j*Math.PI/6)}" cy="${34+19.3*Math.sin(j*Math.PI/6)}" rx="2.8" ry="3.6"/>`).join('')}<path d="M56 20h15M58 40h15M55 49h15M52 54h15"/></g>`,
  `<path stroke-dasharray="3 3" d="M3 32Q28 -9 83 16"/><path d="M4 60h23m27 0h24M11 60l6-10 6 10m36 0 6-10 6 10"/><path stroke-width="10" d="M17 50l15-34 42 10-9 24"/><path stroke="white" stroke-width="7" d="M17 50l15-34 42 10-9 24"/><path stroke="${orange}" stroke-width="7" d="M32 16l42 10"/>${[[17,50],[32,16],[74,26],[65,50]].map(([x,y])=>`<circle fill="white" cx="${x}" cy="${y}" r="6"/><circle fill="currentColor" cx="${x}" cy="${y}" r="1.5"/>`).join('')}`,
  `<g transform="rotate(-24 46 35)"><rect x="25" y="13" width="54" height="44" rx="13" fill="#fff"/><path d="M61 13q21 20 0 44M38 13q23 20 0 44M43 13q23 20 0 44" stroke="${orange}" stroke-width="2"/>${[20,25,30,35,40,45,50].map(y=>`<path d="M54 ${y}h12"/>`).join('')}<ellipse cx="29" cy="35" rx="16" ry="22" fill="#fff"/><ellipse cx="29" cy="35" rx="12" ry="17"/><ellipse cx="29" cy="35" rx="6" ry="9"/><rect x="3" y="31" width="26" height="8" rx="4" fill="#fff"/></g>`,
  `<path fill="#fff" d="M9 22L42 5l35 16v27L44 65 9 49Z"/><path d="M9 22l35 16 33-17M44 38v27M9 31l35 16 33-17M9 40l35 16 33-17"/><path fill="#ffe2ce" stroke="${orange}" d="M9 31l35 16 33-17v9L44 56 9 40Z"/><ellipse cx="43" cy="21" rx="12" ry="6"/><path d="M32 24q10-7 22 0"/>`,
  `<path d="M8 42L26 12l32-6 22 24-15 26-37 6Z" fill="#fff"/><path d="M8 42l26-5-8-25 22 10 10-16 3 28 19-4M28 62l6-25 31 19-4-22-13-12-14 15 27-3-33 28M8 42L26 12"/><path d="M34 37l14-15 13 12-27 3 31 19-4-22Z" fill="#ffb18a" stroke="${orange}"/>`,
  `<path d="M18 59h40l-4-8H22ZM30 51L13 23l12-9 20 31-4 6Z"/><path d="M18 13L60 7l4 11-42 12Z" fill="#fff"/><path d="M57 9l10 1 12 15-8 7-16-14Z" fill="#fff"/><circle cx="22" cy="21" r="9" fill="#fff"/><circle cx="22" cy="21" r="4"/><circle cx="39" cy="45" r="7" fill="#fff"/><circle cx="60" cy="14" r="6" fill="#fff"/><path d="M70 31l-7 7 3 10m11-23 7 9-2 10" stroke="${orange}" stroke-width="3"/>`
  ]
  return `<svg class="sketch" viewBox="0 0 90 70" fill="none" stroke="#263038" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65" aria-hidden="true">${d[i]}</svg>`
}
