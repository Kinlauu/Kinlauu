// Shared chapter structure for the private library and the static blog.
const sections=[
  {title:'理论基础',ids:[0,1,2]},
  {title:'设计实战',ids:[3,4,5]},
  {title:'项目专题',ids:[6,7]}
]
const chapterNo=i=>`${1+Math.floor(i/4)}.${1+i%4}`
const chapterLink=i=>`<a href="#t${i}"><span>${chapterNo(i)}</span> ${topics[i].name}</a>`
const handbookRefs=`<p class="sourceLine">手册编排参考 <a href="https://cquqianli.github.io/docmech/Chapter9/RM%E8%BF%9E%E6%9D%86%E6%9C%BA%E6%9E%84/" target="_blank" rel="noopener">千里 MechaX 机械组入门手册 ↗</a>。本章例题来自个人结构设计笔记。</p>`
function handbook(content,groupId=-1,id=-1,quick=false){
  const selected=sections.find(s=>s.ids.includes(groupId))
  const tabs=[['manual','导读'],...sections.map(s=>['g'+s.ids[0],s.title]),['formula','公式速查']]
  const sidebar=sections.map(s=>`<div class="sectLabel">${s.title}</div>${s.ids.map(g=>`<details ${g===groupId?'open':''}>
    <summary><span>${g+1}</span>${groups[g].name}${icon('down')}</summary>
    <div><a href="#g${g}" class="${g===groupId&&id===-1?'here':''}">章节概览</a>
    ${topics.slice(g*4,g*4+4).map(t=>chapterLink(t.id)).join('')}</div></details>`).join('')}`).join('')
  const page=id>=0?'t'+id:groupId>=0?'g'+groupId:quick?'formula':'manual'
  const selectedTitle=selected?.title||(quick?'公式速查':'导读')
  const crumb=groupId<0?selectedTitle:`${selectedTitle} <i>›</i> <a href="#g${groupId}">第 ${groupId+1} 章　${groups[groupId].name}</a>`
  const pair=(target,label,caption)=>`<a href="#${target}"><small>${label}</small><strong>${caption}</strong></a>`
  const prev=id>=0?id-1:groupId>=0?groupId*4-1:-1
  const next=id>=0?id+1:groupId>=0?groupId*4:0
  const reader=`<div class="turnpage">${prev<0?pair('manual','← 返回','手册导读'):pair('t'+prev,'← 上一节',chapterNo(prev)+'　'+topics[prev].name)}
    ${next===topics.length?pair('formula','继续 →','公式速查'):pair('t'+next,id<0?'开始本章 →':'下一节 →',chapterNo(next)+'　'+topics[next].name)}</div>`
  main.innerHTML=`<div class="handbook">
  <div class="booktabs"><div>${tabs.map(([key,n])=>`<a href="#${key}" class="${selectedTitle===n?'here':''}">${n}</a>`).join('')}</div></div>
  <div class="bookLayout">
  <div class="tree"><button id="openTree" aria-expanded="false">${icon('book')} 结构设计手册 ${icon('down')}</button>
    <div class="branches"><a href="#manual" class="treeTitle">${icon('book')} 结构设计手册</a>${sidebar}<a class="treeTitle last" href="#formula">公式速查</a></div></div>
  <div class="manBody"><div class="crumb"><a href="#manual">结构手册</a> <i>›</i> ${crumb}</div>
    ${content}${groupId>=0?reader:''}
  </div>
  <div class="outline"><b>本页目录</b><div id="localNav"></div><a href="#plan">我的学习计划 ${icon('right')}</a></div>
  </div></div>`
  const tree=$('.tree')
  $('#openTree').onclick=()=>$('#openTree').setAttribute('aria-expanded',tree.classList.toggle('expanded'))
  const focus=tree.querySelector('a[href="#'+page+'"]')
  if(focus){
    focus.classList.add('here')
    tree.scrollTop=Math.max(0,focus.getBoundingClientRect().top-tree.getBoundingClientRect().top-320)
  }
  const headings=[...document.querySelectorAll('.manBody h2:not(.lesson h2:first-child)')]
  const marks=headings.map((h,j)=>{
    const b=document.createElement('button')
    b.textContent=h.dataset.toc||h.textContent
    b.onclick=()=>h.scrollIntoView({block:'start',behavior:'smooth'})
    $('#localNav').append(b)
    return b
  })
  function follow(){
    const active=Math.max(0,headings.filter(h=>h.getBoundingClientRect().top<145).length-1)
    marks.forEach((b,j)=>b.classList.toggle('here',j===active))
  }
  window.onscroll=follow;follow()
}
function introduction(){
  handbook(`<h1>机械结构设计手册</h1>
    <p class="lead">选一个零件，先解释它如何工作，再算出设计依据，最后写下能验证判断的试验。</p>
    <a class="feature" href="#t14">${sketch(3)}<div><small>设计实例　/　4.3</small><h3>轮腿四连杆能走完整个行程吗？</h3><p>改变机架长度和输入角，观察机构在什么位置无法闭合。</p></div>${icon('right')}</a>
    <h2>按项目学习</h2>
    <p>如果正在做项目，可以从遇到的问题直接切入。每条路线都连接到同一份知识卡和学习记录。</p>
    ${[['轮腿落地后，连杆孔边开裂',[0,2,21,26]],['减速电机带不动关节',[16,7,17,19]],['主动带面转动，圆柱却在打滑',[29,23,4,26]]].map(([n,route])=>`<div class="readingPath"><h3>${n}</h3>${route.map(tlink).join(' → ')}</div>`).join('')}
    ${sections.map(s=>`<h2>${s.title}</h2>${s.ids.map(g=>`<a href="#g${g}" class="guideRow"><span>0${g+1}</span><div><h3>${groups[g].name}</h3><p>${groups[g].intro}</p></div>${icon('right')}</a>`).join('')}`).join('')}
    <h2>学习与复习</h2><p>在每节末尾记录推导，选择理论、计算、实测或量产作为自评。<a href="#plan">学习计划</a>会汇总进度。需要回查计算条件时，可直接打开<a href="#formula">公式速查</a>。</p>
    ${handbookRefs}`)
}
function formulaIndex(){
  handbook(`<h1>公式与设计判据速查</h1><p class="lead">按章节查找。点击标题查看变量含义、使用条件与练习。</p>
    <input id="formulaQ" type="search" aria-label="筛选公式" placeholder="搜索齿轮、功率、压杆、EI…">
    ${groups.map((g,j)=>`<section><h2>${j+1}　${g.name}</h2>${topics.filter(t=>t.group===j).map(t=>`<div class="formulaRow" data-t="${t.id}">${chapterLink(t.id)}<p>${t.eq}</p></div>`).join('')}</section>`).join('')}<p id="formulaEmpty" hidden>没有匹配项，试试另一种名称。</p>`,-1,-1,true)
  $('#formulaQ').oninput=()=>{
    const q=$('#formulaQ').value.trim().toLowerCase()
    document.querySelectorAll('.formulaRow').forEach(row=>{
      const t=topics[row.dataset.t]
      row.hidden=![t.name,t.eq,t.a,...t.keys,groups[t.group].name].join(' ').toLowerCase().includes(q)
    })
    document.querySelectorAll('.manBody section').forEach((box,j)=>{
      box.hidden=!box.querySelector('.formulaRow:not([hidden])')
      $('#localNav').children[j].hidden=box.hidden
    })
    $('#formulaEmpty').hidden=!!$('.formulaRow:not([hidden])')
  }
}
function chapterOverview(i){
  const g=groups[i],rows=library().filter(d=>matches(d,i))
  handbook(`<h1>${g.name}</h1><p class="lead">${g.intro}。</p>
    <h2>本章内容</h2>${topics.filter(t=>t.group===i).map(t=>topicRow(t).replace('>'+pad(t.id+1)+'</span>','>'+chapterNo(t.id)+'</span>')).join('')}
    ${i===3?`<a class="feature" href="#t14">${sketch(3)}<div><small>交互实例</small><h3>轮腿四连杆的工作区间</h3><p>修改两固定铰点之间的距离，检查闭环和传动角。</p></div>${icon('right')}</a>`:''}
    <h2>相关资料</h2>${list(rows.slice(0,5))}<a class="back" href="#lib/${i}">全部 ${rows.length} 份资料 ${icon('right')}</a>`,i)
}
function renderLesson(i){
  const t=topics[i],related=docs.filter(d=>d.ids.includes(i)).sort((a,b)=>Number(!!b.uploaded)-Number(!!a.uploaded)||a.ids.indexOf(i)-b.ids.indexOf(i)||Number(b.path.includes('分点知识体系'))-Number(a.path.includes('分点知识体系')))
  const also=articles.filter(d=>d.ids.includes(i))
  const practical=i===14
  handbook(`<article class="reading"><h1><span>${chapterNo(i)}</span>　${practical?'轮腿四连杆的轨迹与杆长优化':t.name}</h1>
    ${practical?linkageArticle():`${designLesson(t)}
    ${i===4?belt():''}
    ${[12,13,15,28].includes(i)?`<a class="feature" href="#t14">${sketch(3)}<div><small>试一试　/　4.3</small><h3>轮腿四连杆运动简图</h3><p>拖动输入杆，查看传动角如何变化。</p></div>${icon('right')}</a>`:''}`}
    <h2>动手练习</h2><p>${t.task}</p>
    ${related.filter(d=>d.uploaded).map(d=>`<p>${esc(d.task)}　<a class="orange" href="#d${d.id}">${esc(d.name)}</a></p>`).join('')}
    <textarea id="memo" aria-label="本节笔记" placeholder="写下推导、实测结果或下一次想验证的问题…">${esc(state[i]?.memo)}</textarea>
    <div class="row"><small id="saved">笔记与自评保存在当前浏览器</small><button class="primary" data-action="note">保存笔记</button></div>
    <h2>掌握程度</h2><div class="levels">${names.map((n,j)=>`<button class="${level(i)===j?'chosen':''}" data-level="${j}">${j?'L'+j+' ':''}${n}</button>`).join('')}</div>
    ${quiz.some(q=>q.topic===i)?'<a class="back" href="#quiz/'+i+'">练习本节选择题 →</a>':''}
    <h2>关联知识点</h2>${t.links.map(tlink).join('')}
    ${related.length?'<h2>原始资料 · '+related.length+'</h2>'+list(related.slice(0,5))+(related.length>5?'<details><summary>更多资料 · '+(related.length-5)+'</summary>'+list(related.slice(5))+'</details>':''):''}
    ${also.length?'<h2>博客延伸阅读</h2>'+list(also):''}
    ${practical?handbookRefs:''}</article>`,t.group,i)
  if(i===4){$('#belt').oninput=calcBelt;calcBelt()}
  if(practical)mountLinkage()
  else mountDesign(i)
  $('#memo').oninput=()=>{saveMemo(i);$('#saved').textContent='已自动保存在此浏览器'}
}

function linkageArticle(){
  return `<p class="lead">一条轨迹看起来足够直，能说明轮腿走得完整个行程吗？先查铰点能否闭合，再看末端传力。</p>
  <h2>从轮腿到四杆简图</h2>
  <p>取固定铰点 A、D，输入杆 AB 长 220 mm，连杆 BC 长 223 mm，输出杆 CD 长 60 mm。机架 AD 的初值为 77√2 mm。输入角 α 是 AB 与 AD 的夹角，对应原笔记中的 45° + θ。</p>
  <h2>交互试验</h2>
  <div class="lab">
    <div class="labTop"><b>平面四连杆</b><button id="resetLab">恢复初值</button></div>
    <div class="labView"><svg id="mechanism" viewBox="0 0 360 302" role="img" aria-label="四连杆当前位姿和连杆中点的运动轨迹"></svg>
    <div class="readout"><div>对角线 BD<strong id="bd"></strong></div><div>传动角 γ<strong id="gamma"></strong></div><div>闭合余量<strong id="margin"></strong></div></div></div>
    <div class="labControls"><label for="angle">输入角 α</label><input id="angle" type="range" min="75" max="105" step="0.1" value="90"><output id="angleVal"></output>
    <label for="baseLen">机架 AD</label><input id="baseLen" type="range" min="90" max="145" step="0.01" value="108.89"><output id="baseVal"></output></div>
    <div class="labOps"><button id="moveLab" class="primary">播放行程</button><button id="caseLab">试试 140 mm</button><button id="switchLab">切换装配分支</button></div>
    <div id="closure"></div>
  </div>
  <p class="labCaption">图 4.3.1　橙色为输入杆，蓝色虚线是连杆中点 P 的轨迹。只分析铰点几何，未计入杆件厚度、间隙和碰撞。</p>
  ${chartPanel()}
  <h2>用闭环条件筛掉不可达姿态</h2>
  <p>给定输入角后，B 的位置已知。以 B、D 为圆心，分别以 BC 和 CD 为半径画圆。交点就是 C。两个交点对应两种装配方式，相切时两条分支重合。</p>
  <div class="formula">BD² = AB² + AD² − 2 AB · AD · cos α<br>163 mm ≤ BD ≤ 283 mm</div>
  <p>闭合余量取 BD − 163 与 283 − BD 中较小的一项。余量为负时两圆没有交点。不能直接把越界的余弦值截到 ±1，否则本来装不上的位置会被画成共线姿态。</p>
  <h2>从一个位置检查到整个行程</h2>
  <p>在 75° 至 105° 区间内，BD 随输入角增大。对这一组杆长，检查两个端点就能判定整段能否闭合。取 BC 和 CD 所在直线的较小夹角 γ，越接近 0°，相同连杆轴力对 D 产生的力矩越小。</p>
  <div class="formula">cos ∠BCD = (BC² + CD² − BD²) / (2 BC · CD)<br>输出力矩大小 M = F · CD · sin γ</div>
  <table class="comparison"><thead><tr><th>机架 AD</th><th>α = 105° 时的 BD</th><th>传动角 γ</th></tr></thead><tbody><tr><td>108.89 mm</td><td>269.55 mm</td><td>43.8°</td></tr><tr><td>120 mm</td><td>276.52 mm</td><td>30.2°</td></tr><tr><td>140 mm</td><td>289.73 mm</td><td>无法闭合</td></tr></tbody></table>
  <h2>回到末端轨迹优化</h2>
  <p>原优化笔记要求末端 E 沿 x = 0 运动，以横坐标偏差的平方和为目标。上图用中点 P 示范轨迹变化。复现 E 点时，还需把它在连杆上的安装方向和偏移量放进同一坐标系，不能用 P 的轨迹代替。</p>
  <div class="formula">S = Σ x<sub>E</sub>²　　最大偏差 = max |x<sub>E</sub>|</div>
  <p>对每组候选尺寸，先筛掉无法闭合的区间，锁定装配分支，再用相同采样点数比较最大偏差、竖直行程和最小传动角。最终把候选方案放回装配体检查碰撞。</p>${referenceRow(14)}`
}
function fourbar(a,d,sign=1){
  const rad=a*Math.PI/180,L=223,r=60
  const B=[220*Math.cos(rad),220*Math.sin(rad)],D=[d,0]
  const dist=Math.hypot(d-B[0],B[1]),m=Math.min(dist-163,283-dist)
  const result={B,D,dist,m}
  if(m<0)return result
  const x=(L*L-r*r+dist*dist)/(2*dist),h=sign*Math.sqrt(Math.max(0,L*L-x*x))
  const u=(d-B[0])/dist,v=-B[1]/dist
  const C=[B[0]+x*u-h*v,B[1]+x*v+h*u]
  const gamma=Math.acos(Math.min(1,Math.abs((L*L+r*r-dist*dist)/(2*L*r))))*180/Math.PI
  return {...result,C,gamma,P:[(B[0]+C[0])/2,(B[1]+C[1])/2]}
}
function mountLinkage(){
  let sign=1,frame=null
  const alpha=$('#angle'),base=$('#baseLen'),plot=$('#mechanism'),play=$('#moveLab')
  const xy=([x,y])=>[112+x*.97,247-y*.97]
  const seg=(a,b,color,w=1,dash='')=>`<path d="M${xy(a)}L${xy(b)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}" fill="none"/>`
  const pin=([name,p])=>{
    const [x,y]=xy(p),right=name==='C'||name==='P',down=name==='D'||name==='A'
    return `<g transform="translate(${x} ${y})">${down?'<path d="M0 0l-11 14h22Z" fill="#c9d0d5" stroke="#26313c"/>':''}<circle r="${name==='P'?4:6}" fill="#fff" stroke="${name==='P'?'#247998':'#212e39'}" stroke-width="2"/><text x="${right?11:-20}" y="${down?21:-7}">${name}</text></g>`
  }
  function draw(){
    const a=+alpha.value,d=+base.value,A=[0,0]
    const {B,C,D,P,gamma,m,dist}=fourbar(a,d,sign)
    const range=Math.min(fourbar(75,d).m,fourbar(105,d).m)
    const points=Array.from({length:121},(_,j)=>fourbar(75+j/4,d,sign)).filter(x=>x.C)
    let shapes=seg(A,D,'#a3afb7',5)+seg(B,D,'#89949e',1.3,'5 5')
    if(points.length)shapes+=`<polyline points="${points.map(p=>xy(p.P).join(',')).join(' ')}" stroke="#247998" stroke-width="2.5" stroke-dasharray="3 3" fill="none"/>`
    if(C)shapes+=seg(B,C,'#26313c',8)+seg(C,D,'#657483',9)
    else {
      const towards=(p,q,l)=>p.map((v,k)=>v+(q[k]-v)*l/dist)
      shapes+=seg(B,towards(B,D,223),'#ae4b2f',6,'6 4')+seg(D,towards(D,B,60),'#ae4b2f',6,'6 4')
    }
    shapes+=seg(A,B,'#ff6c24',9)+Object.entries(C?{A,B,C,D,P}:{A,B,D}).map(pin).join('')
    plot.innerHTML=shapes
    linkageChart(d,a)
    $('#angleVal').textContent=a.toFixed(1)+'°'
    $('#baseVal').textContent=d.toFixed(2)+' mm'
    $('#bd').textContent=dist.toFixed(2)+' mm'
    $('#gamma').textContent=C?gamma.toFixed(1)+'°':'不可达'
    $('#margin').textContent=m.toFixed(2)+' mm'
    $('#closure').textContent=!C?'此位置无法闭合。缩短机架或减小输入角后再试。':range<0?'当前位置可达，但无法走完 75° 至 105° 的全行程。':'全行程可闭合，最小闭合余量为 '+range.toFixed(2)+' mm。'
    $('#closure').className=range<0?'warn':''
  }
  function stop(){cancelAnimationFrame(frame);frame=null;play.textContent='播放行程'}
  document.querySelectorAll('.curvePresets button').forEach(b=>{
    b.onclick=()=>{stop();alpha.value=105;base.value=b.dataset.base;draw()}
  })
  alpha.oninput=base.oninput=()=>{stop();draw()}
  $('#resetLab').onclick=()=>{stop();sign=1;alpha.value=90;base.value=108.89;draw()}
  $('#caseLab').onclick=()=>{stop();alpha.value=105;base.value=140;draw()}
  $('#switchLab').onclick=()=>{sign*=-1;draw()}
  play.onclick=()=>{
    if(frame!==null)return stop()
    const start=performance.now()
    play.textContent='暂停'
    function step(now){
      if(!plot.isConnected)return stop()
      const t=Math.min(1,(now-start)/4200)
      alpha.value=90-15*Math.cos(t*Math.PI)
      draw()
      if(t<1)frame=requestAnimationFrame(step)
      else stop()
    }
    frame=requestAnimationFrame(step)
  }
  draw()
}
