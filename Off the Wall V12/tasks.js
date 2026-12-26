function challenge12(p,item,title,done){
 const {q,type,a,b,key}=Array.isArray(item)?{q:item[0],type:'choice',a:item.slice(1),key:0}:item
 p.classList.add('task12')
 p.replaceChildren()
 function make(parent,tag,text='',action){
 const n=document.createElement(tag);n.textContent=text;parent.append(n);if(action)n.onclick=action;return n}
 make(p,'b',title)
 make(p,'p',q)
 if(type==='match')make(p,'small','Tap a left item, then its match on the right.')
 const area=make(p,'div')
 const norm=x=>x.normalize('NFKC').replace(/[‘’]/g,"'").trim().replace(/\s+/g,' ').toLowerCase()
 if(type==='fill'){
 area.className='fill12'
 const input=make(area,'input')
 input.placeholder='Type your answer';input.autocomplete='off';input.spellcheck=false
 input.setAttribute('autocorrect','off');input.autocapitalize='off';input.enterKeyHint='done'
 const submit=()=>{if(norm(input.value)){input.blur();done(a.some(s=>norm(s)===norm(input.value)))}}
 const btn=make(area,'button','CHECK',submit);btn.disabled=true;btn.className='lime'
 btn.onpointerdown=e=>e.preventDefault()
 input.oninput=()=>btn.disabled=!norm(input.value)
 input.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'){e.preventDefault();submit()}}
 }else if(type==='match'){
 area.className='pairs12'
 const order=shuffle(a.map((_,i)=>i))
 if(order.every((n,i)=>n===i))order.reverse()
 let selected=null,links=a.map(()=>-1)
 const left=make(area,'div'),right=make(area,'div')
 const btn=make(p,'button','CHECK',()=>done(links.every((n,i)=>i===n)));btn.className='lime'
 function draw(){
 left.replaceChildren();right.replaceChildren()
 btn.disabled=links.includes(-1)
 function chip(parent,text,n,fn,active){
 let el=make(parent,'button','',fn);if(active)el.className='chosen12'
 let badge=make(el,'span',n<0?'·':n+1);badge.style.background=['#ffbc52','#6bf8e9','#ff8cbc','#daff38'][n]||'#aaa'
 make(el,'span',text)}
 a.forEach((text,i)=>chip(left,text,i,()=>{selected=selected===i?null:i;draw()},selected===i))
 order.forEach(j=>chip(right,b[j],links.indexOf(j),()=>{
 if(selected===null){let old=links.indexOf(j);if(old>=0)links[old]=-1}
 else{let old=links.indexOf(j);if(old>=0)links[old]=links[selected];links[selected]=j;selected=null}
 draw()},false))
 }
 draw()
 }else{
 let ids=a.map((_,i)=>i)
 for(let i of type==='tf'?ids:shuffle(ids))make(area,'button',a[i],()=>done(i===key))
 }
 function fit(){
 if(!p.classList.contains('task12'))return
 p.style.fontSize=''
 let z=parseFloat(getComputedStyle(p).fontSize)
 while(p.offsetHeight>innerHeight*.91&&z>9)p.style.fontSize=(z-=.5)+'px'
 }
 fit()
 const observer=new ResizeObserver(()=>{if(!p.contains(area))observer.disconnect();else fit()})
 observer.observe($('battle'))
 new MutationObserver(function(_,obs){if(!p.contains(area)){observer.disconnect();obs.disconnect()}}).observe(p,{childList:true})
}
