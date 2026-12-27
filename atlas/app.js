'use strict'
const {groups,topics,plan}=ATLAS
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const token=$('meta[name=atlas]').content, local=token!=='static'
const blog=local?'http://127.0.0.1:'+(Number(location.port)+1)+'/':'./'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad=i=>String(i).padStart(2,'0')
const icons={
 search:'M20 20l-5-5M10 3a7 7 0 1 0 .01 0',
 plus:'M12 4v16M4 12h16',out:'M5 19 18 6M6 6h12v12',right:'M4 12h16m-7-7 7 7-7 7',
 box:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 graph:'M12 3a3 3 0 1 0 .01 0M5 15a3 3 0 1 0 .01 0M19 15a3 3 0 1 0 .01 0M11 9l-5 6m7-6 5 6M8 18h8',
 close:'M5 5l14 14M5 19 19 5',upload:'M4 16v4h16v-4M12 16V3l-5 5m5-5 5 5',
 back:'M20 12H4l7 7m-7-7 7-7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 down:'M6 9l6 6 6-6',check:'M4 13l5 5L20 6',star:'M12 3l3 6 6 1-4.5 4.6 1 6-5.5-3-5.5 3 1-6L3 10l6-1Z'
}
function icon(k){return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
const ext=(path,title)=>`<a class="ext" target="_blank" rel="noopener" href="${blog+path}">${esc(title)} ${icon('out')}</a>`
let docs=[],model='',timer,searchSeq=0,ready=false
let state=JSON.parse(localStorage.getItem('kinlau.v1')||'{}')
let quiz=[],answers=state.answers||{}
const save=()=>localStorage.setItem('kinlau.v1',JSON.stringify(state))
const level=i=>state[i]?.level||0
const names=['待学习','理论','计算','实测','量产']
const matches=(d,g)=>d.ids.some(i=>topics[i].group===g)
const articles=ARTICLES.map((d,i)=>({...d,kind:d.path.startsWith('RM/')?'RM':'博客',id:'a'+i,article:true}))
const library=()=>local?docs:articles
function toast(msg){
  clearTimeout(timer);$('#toast').textContent=msg;$('#toast').className='on'
  timer=setTimeout(()=>$('#toast').className='',3100)
}
async function api(path,args){
  const res=await fetch('/api/'+path,{headers:{'X-Atlas':token,'Content-Type':'application/json'},method:args?'POST':'GET',body:args?JSON.stringify(args):null})
  const data=await res.json()
  if(!res.ok)throw new Error(data.error||'请刷新页面，重新连接学习站。')
  return data
}
function header(page){
  $('header').innerHTML=`<div class="wrap bar"><a class="brand" href="#home"><img src="./atlas/k.svg" alt="">Kinlau</a>
    <nav>${[['home','知识地图'],['manual','结构手册'],['plan','学习计划'],['lib','资料库']].map(([p,n])=>`<a class="${page===p?'active':''}" href="#${p}">${n}</a>`).join('')}${ext('work/index.html','博客')}</nav>
    <div class="actions"><button class="search" data-action="search" aria-label="搜索">${icon('search')}<span>搜索知识点、资料</span><kbd>Ctrl K</kbd></button>
    <button class="primary" data-action="upload">${icon('plus')}${local?'收录资料':'写笔记'}</button></div></div>`
  $('footer').innerHTML=`<div class="wrap"><span>Kinlau　/　Mechanical Design</span>${ext('RM/机械组自学内容一览.html','RoboMaster')}${ext('EMM/Contents.html','大学与升学')}<small>${local?'本机资料库':'博客公开版'}</small></div>`
}
const cap=t=>`<div class="eyebrow">${t}</div>`
function groupCard(g,i){
  return `<a class="card" href="#g${i}"><div>${sketch(i)}<span class="no">${pad(i+1)}</span></div>
    <h3>${g.name}</h3><p>${g.labels}</p>
    <aside>4 个知识点 <b>·</b> ${library().filter(d=>matches(d,i)).length} ${local?'份资料':'篇笔记'} ${icon('right')}</aside></a>`
}
function home(graph){
  main.innerHTML=`<section class="hero"><div class="wrap">
    <div class="copy">${cap('MECHANICAL DESIGN')}<h1>机械结构知识库<em>.</em></h1>
    <p>从基础力学到机器人实践，串联设计笔记、项目经验与面试复盘。</p>
    <div class="stats">${[[groups.length,'知识领域'],[topics.length,'核心知识点'],[library().length,local?'学习资料':'博客笔记']].map(([x,n])=>`<div><strong>${x}</strong>${n}</div>`).join('')}</div></div>
    <div class="figure">${drawing()}<span>FIG. 01　/　齿轮轴系</span></div>
    </div></section>
    <section class="wrap map"><div class="row"><h2>知识领域</h2><div class="toggle">
    <a class="${!graph?'chosen':''}" href="#home">${icon('box')}卡片</a><a class="${graph?'chosen':''}" href="#graph">${icon('graph')}图谱</a></div></div>
    ${graph?network():`<div class="grid">${groups.map(groupCard).join('')}</div>`}
    </section><section class="wrap next">${practicePanel()}<div class="row"><h2>接下来学什么</h2><a href="#plan">查看学习计划 ${icon('right')}</a></div>
    ${topicRow(topics[plan.flatMap(w=>w[2]).find(id=>level(id)<2)??0])}</section>`
}
function network(){
  const pos=[[180,70],[490,55],[820,70],[850,225],[820,378],[490,390],[180,378],[150,225]]
  const pts=[[490,225],...pos]
  return `<div class="network"><svg viewBox="0 0 1000 450" width="100%">${pos.map(([x,y],i)=>{
    const cross=topics.filter(t=>t.group===i).flatMap(t=>t.links.map(id=>topics[id].group)).concat(topics.filter(t=>t.links.some(id=>topics[id].group===i)).map(t=>t.group))
    const lines=[...new Set(cross)].filter(j=>j>i).map(j=>`<path d="M${x} ${y}L${pos[j].join(' ')}" stroke="#aab4bc" stroke-width="${Math.min(4,cross.filter(g=>g===j).length)}" fill="none"/>`).join('')
    return lines+`<path d="M490 225L${x} ${y}" stroke="#f65d1d" fill="none" stroke-dasharray="5 5"/>`
  }).join('')}${pts.map(([x,y],i)=>`<a href="${i?'#g'+(i-1):'#plan'}"><rect x="${x-103}" y="${y-35}" width="206" height="70" rx="9" stroke="#c9cfd0" fill="${i?'white':'#23282b'}"/><text text-anchor="middle" x="${x}" y="${y+7}" fill="${i?'#242628':'white'}" font-size="22">${i?groups[i-1].name:'五周学习计划'}</text></a>`).join('')}</svg></div>
  <div class="routes"><small>实线连接有相关知识点的领域，虚线通向学习计划。也可以沿下面三条项目路线阅读。</small>${[['轮腿落地',[28,0,2,21,26]],['传动选型',[16,7,5,8,9]],['夹爪调姿',[29,4,23,11,31]]].map(([name,ids])=>`<p><b>${name}</b>${ids.map(tlink).join(' → ')}</p>`).join('')}</div>`
}
const tlink=i=>`<a class="chip" href="#t${i}">${topics[i].name}</a>`
const back=(url='home',title='知识地图')=>`<a class="back" href="#${url}">${icon('back')}${title}</a>`
function topicRow(t){
  return `<a class="topic" href="#t${t.id}"><span class="no">${pad(t.id+1)}</span><div><h3>${t.name}</h3><p>${t.q}</p></div>
  <small class="${level(t.id)?'orange':''}">${names[level(t.id)]}</small>${icon('right')}</a>`
}
function saveMemo(i){state[i]={...state[i],memo:$('#memo').value};save()}
function belt(){
  return `<details open><summary>同步带中心距试算</summary><div id="belt">${['小轮齿数','大轮齿数','节距 mm','节线长 mm'].map((n,i)=>`<label>${n}<input type="number" min="0.01" step="any" value="${[20,30,2,200][i]}"></label>`).join('')}</div><b class="orange" id="result"></b></details>`
}
function calcBelt(){
  const [z1,z2,p,l]=[...document.querySelectorAll('#belt input')].map(x=>+x.value)
  const b=l-p*(z1+z2)/2,c=(b+Math.sqrt(b*b-2*((z1-z2)*p/Math.PI)**2))/4
  $('#result').textContent=Number.isInteger(z1)&&Number.isInteger(z2)&&z2>=z1&&z1>0&&p>0&&c>p*(z1+z2)/(2*Math.PI)&&Math.abs(l/p-Math.round(l/p))<1e-6?'中心距约 '+c.toFixed(2)+' mm　·　带齿数 '+Math.round(l/p):'检查齿数、节距和带长，带齿数应为整数且两轮不能重叠。'
}
function study(){
  const done=topics.filter(t=>level(t.id)>=2).length,extra=docs.filter(d=>d.uploaded)
  main.innerHTML=`<section class="inner">${back()}${cap('STUDY PLAN')}<div class="row"><h1>五周学习计划</h1><button class="primary" data-action="export">导出学习记录</button></div>
    <p>先达到 L2，能自己算出结果。再用实测和量产记录支撑更高的自评。</p>
    <div class="progress"><div style="width:${100*done/32}%"></div></div><small>已达到 L2 计算及以上　${done} / 32</small>${practicePanel()}
    ${extra.length?'<h2>新资料练习</h2>'+extra.map(d=>`<a class="topic" href="#t${d.ids[0]}"><div><h3>${esc(d.name)}</h3><p>${esc(d.task)}</p></div>${icon('right')}</a>`).join(''):''}
    ${plan.map(([n,p,ids],j)=>`<details ${j===0?'open':''}><summary>第 ${j+1} 周　${n}　<small>${ids.filter(i=>level(i)>=2).length} / ${ids.length}</small></summary><p>${p}</p>${ids.map(i=>topicRow(topics[i])).join('')}</details>`).join('')}
    </section>`
}
function list(rows){
  return rows.map(d=>`<a class="doc" ${d.article?`target="_blank" rel="noopener" href="${blog+d.path}"`:`href="#d${d.id}"`}><small>${esc(d.kind)}</small><div>${esc(d.name)}${d.ocr?' · OCR':''}${d.uploaded?' · 新收录':''}</div>${icon(d.article?'out':'right')}</a>`).join('')||'<p class="empty">没有匹配的资料</p>'
}
function lib(filter){
  main.innerHTML=`<section class="inner">${back()}${cap('LIBRARY')}<h1>资料库</h1>
    <div class="filters"><input id="term" type="search" placeholder="搜索标题、摘要和正文"><select id="filter" aria-label="领域"><option value="">全部领域</option>${groups.map((g,i)=>`<option value="${i}">${g.name}</option>`).join('')}${local?'<option value="new">新收录</option>':''}</select></div>
    <div id="found"></div></section>`
  $('#filter').value=filter||''
  $('#filter').onchange=$('#term').oninput=()=>find(false)
  find(false)
}
async function find(all){
  const seq=++searchSeq, q=$('#term').value.trim().toLowerCase().slice(0,120),g=$('#filter')?.value||''
  const hits=local&&q?await api('search?q='+encodeURIComponent(q)):[]
  if(seq!==searchSeq||!$('#found'))return
  const pool=all&&local?[...docs,...articles]:library()
  const rows=pool.filter(d=>g===''||(g==='new'?d.uploaded:matches(d,+g))).map(d=>[d,
    d.name.toLowerCase().includes(q)?4:(d.summary||'').toLowerCase().includes(q)?3:d.ids.some(i=>topics[i].name.toLowerCase().includes(q))?2:hits.includes(d.id)?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
  const tt=topics.filter(t=>[t.q,t.a,t.name,t.task,t.eq,...(designCases[t.id]?.slice(0,5)||[]),t.id===14?'轮腿四连杆 传动角 杆长优化 RM连杆机构 闭合余量 交互试验':'',groups[t.group].name,state[t.id]?.memo,...t.keys].join(' ').toLowerCase().includes(q))
  $('#found').innerHTML=(all?'<h3>'+(q?'知识点':'常用知识点')+'</h3>'+tt.slice(0,q?32:6).map(t=>tlink(t.id)).join(''):'')+'<h3>资料 · '+rows.length+'</h3>'+list(rows)
}
async function read(id){
  const d=docs.find(x=>x.id===id)
  if(!d)return lib()
  main.innerHTML=`<section class="inner">${back('lib','资料库')}${cap(d.kind+' / '+(d.mode||'原文摘录'))}<h1>${esc(d.name)}</h1><small>${esc(d.path)}</small>
    <div class="lesson">${d.name.startsWith('力学与传动选择题')?practicePanel():''}<p>${esc(d.summary)}</p>${d.task?`<b>复习任务</b><p>${esc(d.task)}</p>`:''}${d.ids.map(tlink).join('')}</div>
    <div class="row"><h2>${d.ocr?'识别正文 · 请与原件核对':'正文'}</h2><button class="primary" data-action="download">下载原件</button></div>
    <pre id="text">读取中…</pre></section>`
  $('[data-action=download]').onclick=async()=>{
    const res=await fetch('/api/source/'+id,{headers:{'X-Atlas':token}})
    if(!res.ok)return toast('未找到原件')
    const a=document.createElement('a');a.href=URL.createObjectURL(await res.blob());a.download=d.path.split('/').pop();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
  const el=$('#text')
  el.textContent=(await api('read/'+id)).body
}
function modal(title,body){
  dialog.innerHTML=`<div class="row"><h2>${title}</h2><button aria-label="关闭" data-action="close">${icon('close')}</button></div>${body}<p id="err" role="alert"></p>`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
function search(){
  modal('搜索知识库','<input type="search" id="term" placeholder="试试「预紧」「M2006」「四连杆」"><div id="found"></div>')
  $('#term').focus();$('#term').oninput=()=>find(true);find(true)
}
function choices(sel){
  return `<select id="dest" aria-label="归档知识点"><option value="">选择一个知识点</option>${topics.map(t=>`<option ${sel===t.id?'selected':''} value="${t.id}">${groups[t.group].name} / ${t.name}</option>`).join('')}</select>`
}
function upload(){
  if(!local){
    modal('写笔记',`<p>公开版的笔记保存在此浏览器。选择知识点后，在动手练习下方记录想法。</p>${choices()}<div class="buttons"><button class="primary" data-action="go">打开知识点</button></div>`)
    return
  }
  modal('收录资料',`<label class="drop">${icon('upload')}<b id="fname">拖放文件到这里，或点击选择</b><small>MD / TXT / PDF / DOCX / PPTX　最大 50 MB</small><input type="file" id="file" accept=".md,.txt,.pdf,.docx,.pptx"></label>
    <textarea id="paste" placeholder="也可以直接粘贴一段新的学习笔记…"></textarea>
    <details id="settings"><summary>模型接口设置 ${model?'· '+esc(model):''}</summary>
    <p>支持 Chat Completions 兼容接口。仅在本次服务运行期间保存设置。</p>
    <label>接口根地址<input type="url" id="url" placeholder="https://api.openai.com/v1" autocomplete="off"></label>
    <label>模型名称<input id="modelName" placeholder="输入服务商提供的模型名"></label>
    <label>API Key<input type="password" id="key" autocomplete="off" placeholder="本地免密模型可留空"></label>
    <button data-action="configure" class="primary">应用设置</button></details>
    <label class="check"><input type="checkbox" id="ai">使用 AI 摘要<span id="modelLabel">${model?esc(model):'需设置接口'}</span></label>
    <small>默认本地提取。勾选后将发送新资料正文的前 24,000 字符和知识点名称到配置的模型。请先检查隐私信息。</small>
    <div class="buttons"><button data-action="parse" class="primary">生成归档建议 ${icon('right')}</button></div>`)
  const f=$('#file'),drop=$('.drop')
  f.onchange=()=>{$('#fname').textContent=f.files[0]?.name||'选择文件'}
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('drag')}
  drop.ondragleave=()=>drop.classList.remove('drag')
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('drag');f.files=e.dataTransfer.files;f.onchange()}
  $('#ai').onchange=()=>{if($('#ai').checked&&!model)$('#settings').open=true}
}
const value=s=>$(s).value.trim()
async function parse(){
  const files=$('#file').files,body=value('#paste'),ai=$('#ai').checked
  if(files.length>1||files.length&&body)throw Error('请一次提交一个文件或一段文字。')
  if(!files.length&&!body)throw Error('请选择文件或粘贴文字。')
  if(ai&&!model)throw Error('请先配置模型接口。')
  const file=files[0]||new File([body],'随手记.md')
  if(file.size>50*1024**2)throw Error('文件超过 50 MB。')
  const data=await new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=()=>fail(Error('读取失败'));r.readAsDataURL(file)})
  const d=await api('analyze',{filename:file.name,data,ai})
  if(!dialog.open||!$('#paste')||$('#file')?.files!==files)return
  if(d.existing){dialog.close();toast('资料已存在，已打开原记录');location.hash='d'+d.existing;return}
  modal('确认归档',`<small>${d.mode} · 可修改后再保存</small>
    <label>标题<input id="name" maxlength="100" value="${esc(d.name)}"></label>
    <label>归档知识点${choices(d.ids[0])}</label>
    <label>摘要<textarea id="summary" maxlength="1600">${esc(d.summary)}</textarea></label>
    <label>复习任务<textarea id="task" maxlength="300">${esc(d.task)}</textarea></label>
    <div class="buttons"><button data-id="${d.id}" data-action="save" class="primary">确认收录</button></div>`)
}
async function action(el){
  const k=el.dataset.action,id=+location.hash.slice(2)
  if(k==='export'){
    const notes=['# 机械结构学习记录','',new Date().toLocaleDateString(),'']
    for(const t of topics){
      notes.push('## '+t.name+'　'+names[level(t.id)],'',t.task,'',state[t.id]?.memo||'','')
      for(const d of docs.filter(d=>d.uploaded&&d.ids.includes(t.id)))notes.push('### '+d.name,'',d.summary,'','- [ ] '+d.task,'')
    }
    notes.push('## 待复习错题','')
    for(const q of quiz.filter(q=>answers[q.i]!=null&&answers[q.i]!==q.a))notes.push(q.t,'','参考答案　'+q.o[q.a],'',q.e,'')
    const a=document.createElement('a')
    a.download='我的机械结构学习记录.md'
    a.href=URL.createObjectURL(new Blob([notes.join('\n')],{type:'text/markdown;charset=utf-8'}))
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
  if(k==='close')dialog.close()
  if(k==='search')search()
  if(k==='upload')upload()
  if(k==='note'){saveMemo(id);toast('笔记已保存在当前浏览器')}
  if(k==='go'&&!value('#dest'))$('#err').textContent='请选择一个知识点。'
  if(k==='go'&&value('#dest')){const to=value('#dest');dialog.close();location.hash='t'+to}
  if(el.dataset.level){
    state[id]={...state[id],level:+el.dataset.level};save()
    document.querySelectorAll('[data-level]').forEach(b=>b.classList.toggle('chosen',b===el))
    toast('自评已更新')
  }
  if(!['configure','parse','save'].includes(k))return
  const original=el.innerHTML
  el.disabled=true;el.textContent='处理中…';$('#err').textContent=''
  try{
    if(k==='configure'){
      model=(await api('model',{url:value('#url'),name:value('#modelName'),key:value('#key')})).model
      $('#key').value='';$('#modelLabel').textContent=model;$('#settings').open=false;$('#settings summary').textContent='模型接口设置 · '+model
    }
    if(k==='parse')await parse()
    if(k==='save'){
      if(!value('#dest'))throw Error('请选择知识点。')
      const d=await api('save',{id:el.dataset.id,topic:value('#dest'),name:value('#name'),summary:value('#summary'),task:value('#task')})
      docs.unshift(d);dialog.close();location.hash='d'+d.id;toast('已加入资料库与学习计划')
    }
  }catch(e){if($('#err'))$('#err').textContent=e.message}
  finally{el.innerHTML=original;el.disabled=false}
}
function route(){
  if(!ready)return
  searchSeq++
  dialog.close()
  const [key,filter]=location.hash.slice(1).split('/'),i=+key.slice(1)
  const switchView=(key==='home'||key==='graph')&&!!$('.toggle')
  if(!switchView)window.scrollTo(0,0)
  window.onscroll=null
  const book=key==='manual'||key==='formula'||/^[gt]\d+$/.test(key)
  header(book?'manual':key==='plan'||key==='quiz'?'plan':key==='lib'||key.startsWith('d')?'lib':'home')
  if(key==='plan')study()
  else if(key==='manual')introduction()
  else if(key==='formula')formulaIndex()
  else if(key==='quiz')practice(filter)
  else if(key==='lib')lib(filter)
  else if(/^g\d+$/.test(key)&&groups[i])chapterOverview(i)
  else if(/^t\d+$/.test(key)&&topics[i])renderLesson(i)
  else if(key.startsWith('d'))read(key.slice(1)).catch(e=>toast(e.message))
  else home(key==='graph')
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button')
  if(el)action(el)
  if(e.target.closest('dialog a'))dialog.close()
  if(e.target===dialog){
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dialog.close()
  }
})
window.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dialog.open)search()}
})
window.addEventListener('hashchange',route)
async function init(){
  if(local){
    try{
      const res=await api('index')
      docs=res.docs;model=res.model;quiz=res.quiz||[]
    }catch{main.innerHTML='<section class="inner">无法连接本机资料库，请重新启动学习站并刷新页面。</section>';return}
  }
  ready=true;route()
}
const bookScript=document.createElement('script')
bookScript.src='./atlas/manual.js?v=2'
bookScript.onload=init
bookScript.onerror=()=>{main.textContent='未加载手册，请刷新页面或重新启动学习站。'}
const caseScript=document.createElement('script')
caseScript.src='./atlas/design.js?v=2'
caseScript.onload=()=>document.head.append(bookScript)
caseScript.onerror=bookScript.onerror
document.head.append(caseScript)

function practicePanel(){
  if(!quiz.length)return ''
  const done=quiz.filter(q=>answers[q.i]===q.a).length
  const wrong=quiz.filter(q=>answers[q.i]!=null&&answers[q.i]!==q.a).length
  return `<div class="practice row"><div><h3>力学与传动自测</h3><p>原题库　${quiz.length} 题　·　已答对 ${done} 题</p></div>
    <div class="buttons">${wrong?`<a href="#quiz/wrong">错题本 (${wrong})</a>`:''}<a class="primary" href="#quiz">${done?'继续练习':'开始练习'}</a></div></div>`
}
function practice(mode){
  if(!quiz.length)return study()
  const select=mode==='wrong'?quiz.filter(q=>answers[q.i]!=null&&answers[q.i]!==q.a):mode?quiz.filter(q=>q.topic===Number(mode)):quiz
  let index=Math.max(0,select.findIndex(q=>answers[q.i]===undefined))
  function show(){
    const q=select[index]
    if(!q){
      main.innerHTML=`<section class="inner">${back('plan','学习计划')}<h2>本组已完成</h2>${practicePanel()}</section>`
      return
    }
    main.innerHTML=`<section class="inner">${back('plan','学习计划')}${cap('PRACTICE / '+(index+1)+' OF '+select.length)}
      <h1>${esc(q.chapter)}</h1><div class="lesson"><h2>${esc(q.t)}</h2>
      ${q.o.map((x,j)=>`<button class="answer"><span>${String.fromCharCode(65+j)}</span>${esc(x)}</button>`).join('')}
      <div id="explain"></div></div>
      <div class="row"><button id="prev" ${index?'':'disabled'}>上一题</button><small>原题库第 ${q.i} 题</small><button class="primary" id="forward">${index===select.length-1?'完成':'下一题'}</button></div></section>`
    $('#prev').onclick=()=>{index--;show()}
    $('#forward').onclick=()=>{index++;show()}
    document.querySelectorAll('.answer').forEach((btn,j)=>btn.onclick=()=>{
      answers[q.i]=j;state.answers=answers;save()
      document.querySelectorAll('.answer').forEach((b,k)=>{b.disabled=true;b.classList.add(k===q.a?'correct':k===j?'wrong':'muted')})
      $('#explain').innerHTML=`<h3>${q.a===j?'回答正确':'再看一次原题解析'}</h3><p>${esc(q.e)}</p>${tlink(q.topic)}`
    })
  }
  show()
}
