const overlay=$('wipe')
// One isotropic transform. Render directly to device pixels, never a 640px bitmap.
function stage10(c,art){
 const w=overlay.clientWidth,h=overlay.clientHeight
 const d=Math.min(devicePixelRatio||1,2880/Math.max(w,h),Math.sqrt(4200000/(w*h)))
 const W=Math.max(1,Math.round(w*d)),H=Math.max(1,Math.round(h*d))
 if(overlay.width!==W||overlay.height!==H){overlay.width=W;overlay.height=H}
 const tall=W/H<1.03,scale=Math.min(W/(tall?360:640),H/(tall?626:360))
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true
 c.fillStyle='#140d29';c.fillRect(0,0,W,H)
 const z=Math.max(W/art.width,H/art.height)
 if(art.naturalWidth)c.drawImage(art,(W-art.width*z)/2,(H-art.height*z)/2,art.width*z,art.height*z)
 c.fillStyle='#120825dd';c.fillRect(0,0,W,H)
 c.setTransform(scale,0,0,scale,W/2-320*scale,H/2-180*scale)
 return {tall,scale,W,H}
}
function reveal(k){
 mode='reveal';$('map').hidden=true;$('swap').hidden=true;$('music').hidden=true;overlay.style.display='block'
 const W=640,H=360,c=g,tau=Math.PI*2,tag=sheet('assets/6.png'),intro=[sheet("assets/frames"+(10+k)+".webp")],take=[sheet("assets/frames"+(14+k)+".webp")]
 const ink='#160e2b',white='#fff1c7',pink='#ff257a',lime='#d7ff13',colors=['#ff8123','#f338e2','#30e4dd',lime]
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function circ(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function line(x,y,a,b,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function label(s,x,y,size,color=white,edge=0){c.font='bold '+size+'px DejaVu Sans Mono';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(edge){c.strokeStyle=ink;c.lineWidth=edge;c.strokeText(s,x,y)}c.fillStyle=color;c.fillText(s,x,y)}
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>1-(1-clamp(n))**3

 function paint(img,t,...args){
 let j=Math.floor(t*9)%(img===intro[0]&&!k?8:9)
 let u=img.naturalWidth/4;if(u)c.drawImage(img,j%4*u,Math.floor(j/4)*u,u,u,...args)
}
function wipe(i,q,t,intro){
let col=colors[i]
c.save()
if(i===0){
let x=60+260*q,y=180-135*Math.abs(Math.sin(q*Math.PI*2)),r=6+80*q+315*q**5
for(let l=0;l<25;l++)line(x-r-120,y-85+l*7,x,y-90+l*7,l%3+1,l%2?col:white)
c.translate(x,y);c.rotate(t*6);c.scale(r/100,r/100)
circ(0,0,101,ink);circ(0,0,97,'#af291e');circ(-6,-7,90,col)
c.clip();c.fillStyle='#ffcf5777';for(let a=-90;a<90;a+=9)for(let b=-90;b<90;b+=9)c.fillRect(a,b,2,2)
line(0,-100,0,100,6,ink);line(-100,0,100,0,6,ink)
for(let m of [-1,1]){c.beginPath();c.arc(m*138,0,98,0,tau);c.stroke()}
}else if(i===1){
for(let j=0;j<32;j++){
let v=clamp(q*1.8-.78*(.5+.5*Math.sin(j*.44+t*6))),h=190*v
box(j*20,180-h,21,2*h,ink)
for(let k=0;k<h;k+=10)for(let d of [-1,1])box(j*20+1,178+k*d,17,7,k>h-15?white:k<60?pink:col)}
let r=q*103;c.translate(320,180);c.rotate(t*9);circ(0,0,r,ink)
for(let k=1;k<=11;k++){c.strokeStyle='#584166';c.lineWidth=1;c.beginPath();c.arc(0,0,r*k/12,0,tau);c.stroke()}
circ(0,0,r*.4,pink);circ(0,0,r*.1,ink);line(0,-r*.88,0,-r*.46,4,white)
}else if(i===2){
c.translate(320,180);c.rotate(t*4)
for(let j=0;j<10;j++){c.rotate(tau/10);c.beginPath();c.moveTo(0,0);c.lineTo(415,0);c.arc(0,0,415,0,.655*q);c.closePath();c.fillStyle=[col,ink,white,ink,col][j%5];c.fill();line(0,0,400,0,3,ink)}
for(let r=1;r<4;r++){c.strokeStyle=r%2?pink:white;c.lineWidth=5;c.beginPath();c.arc(0,0,r*q*94,0,4.5);c.stroke()}
if(q>.28){
let r=164*ease((q-.28)/.7)
circ(0,0,r+5,ink);circ(0,0,r,col);circ(0,0,r*.95,ink);c.clip()
paint(intro[0],t,-r,-r,r*2,r*2)}
}else{
for(let j=0;j<5;j++){
let p=clamp(q*5-j);if(!p)continue
let y=25+j*80;c.save();if(j%2){c.translate(640,0);c.scale(-1,1)}
let x=-85+820*p;c.lineCap='round';line(-70,y+28,x,y+28-p*55,145,ink);line(-70,y+28,x,y+28-p*55,131,[pink,col,'#11d0c5',pink,col][j])
for(let k=0;k<48;k++){let a=k*51%660,b=y+28-a*.067;if(a<x){line(a,b+34,a,b+45+((k*31)%64)*q,2+k%5,ink);circ(a,b-50-k*17%32,k%5+1,col)}}
c.restore()}
if(q>.43){
let r=270*ease((q-.43)/.57)
c.save();c.translate(320,180);c.rotate(-.12);c.beginPath()
for(let j=0;j<42;j++){let a=j*tau/42,l=r*(j%2?.56:1);c.lineTo(l*Math.cos(a),l*.77*Math.sin(a))}
c.closePath();c.fillStyle=ink;c.fill();c.clip();paint(intro[0],t,-r,-r*.88,r*2,r*2);c.restore()}
}
c.restore()
}


 let i=k
 Promise.all([tag,...intro,...take].map(a=>a.decode().catch(()=>{}))).then(()=>{
 let start=performance.now()
 function animate(now){
 let t=(now-start)/1000
 const {tall,scale,W:pw,H:ph}=stage10(c,wallArt)
 c.save()
 if(t<1.15){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,pw,ph);c.restore();c.save()}
 if(t>=3.78){c.restore();overlay.style.display='none';battle();return}
 let q=clamp(1-Math.abs(t-1.15)/.83)
if(t>=1.15){
let a=t<2.55?intro:take,img=a[Math.floor(t*9)%a.length],col=colors[i]
let side=Math.max(pw,ph)/scale
paint(img,t<2.55?t:t-2.55,320-side/2,180-side/2,side,side)
box(320-side/2,180-side/2,side,side,'#110827e8')
if(tall)c.translate(164,166)
for(let k=0;k<26;k++){let x=(k*93+t*160)%480-160;line(x,355-k*14,x+100,326-k*14,k%4+1,k%2?col:ink)}
c.save()
if(tall)c.translate(-164,-166)
let x=tall?156:276,y=tall?-123:4,u=tall?328:352
box(x-4,y-4,u+8,u+8,col)
paint(img,t<2.55?t:t-2.55,x,y,u,u)
c.restore()
c.save();c.translate(tall?156:139,tall?192:177);c.rotate(-.09);let z=(tall?1:.86)+.04*Math.sin(t*8);c.scale(z,z)
box(-127,-112,254,41,ink);label('CHALLENGER',0,-92,25,white)
c.drawImage(tag,i%2*887,Math.floor(i/2)*444,887,443,-160,-77,320,160)
box(-120,84,240,36,ink);label(t<2.55?'BATTLE  /  0'+(i+1):'TAPE AT RISK',0,102,21,col);c.restore()
}

 c.restore()
 c.save()
 c.translate(320,180)
 let zoom=Math.max(pw/(640*scale),ph/(360*scale))
 c.scale(zoom,zoom);c.translate(-320,-180)
 if(q>0)wipe(i,Math.min(1,q*1.2),t,intro)
 c.restore()
 requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
 })
}
function hud9(){
 const canvas=$('lights'),j=kept.length,name=pending>=0?people[pending][0]:people[kept.at(-1)]?.[0],k=pending>=0?7:20
 let c=canvas.getContext('2d'),ink='#150e29',cream='#fff4d9',lime='#dcff24',col=['#ff3889','#51f6f2','#ffae36',lime],win=k>=11,rec=k>=5&&!win
c.save();c.setTransform(1,0,0,1,0,0)
function rect(x,y,w,h,a){c.fillStyle=a;c.fillRect(x,y,w,h)}
function dot(x,y,r,a){c.fillStyle=a;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function text(s,x,y,size,a){c.fillStyle=a;c.font='bold '+size+'px DejaVu Sans Mono';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}

for(let n=0;n<4;n++){
let active=kept.includes(n),blink=n===pending,lit=active||blink,a=active?col[n]:blink?'#ff3847':'#756d88'
c.save();c.translate(51+59*n,40)
if(n===j&&win&&k<15){let z=1+.22*Math.sin((k-10)*.7);c.scale(z,z)}
rect(-25,-15,50,30,ink);rect(-22,-18,44,36,ink);rect(-12,19,24,8,ink)
if(lit){c.shadowColor=a;c.shadowBlur=11}
rect(-23,-14,46,28,a);rect(-21,-16,42,32,a);c.shadowBlur=0
rect(-20,-13,40,23,ink);rect(-18,-11,36,6,lit?cream:'#80768c');rect(-18,-5,36,2,a)
for(let x of [-11,11]){dot(x,3,5,a);dot(x,3,2,ink)}
rect(-5,1,10,4,lit?cream:'#463e55');rect(-13,12,26,4,ink)
c.shadowColor=a;c.shadowBlur=lit?9:0;rect(-10,21,20,4,lit?a:'#373044');if(lit)rect(-7,22,14,2,cream)
c.restore()}

 c.restore()
 $('hint').textContent=rec?'● REC · '+name:j===4?'RETURN TO THE WALL':j+'/4  ·  '+people.slice(0,4).filter((_,i)=>!kept.includes(i)).map(a=>a[3]).join(' · ')
}
function animateMix(ok){
 const c=g,bg=wallArt
 const ink='#140d2a',cream='#fff6d4',pink='#ff3889',lime='#d6ff32',aqua='#51f6f2',colors=[pink,aqua,'#ffae36',lime],pi=Math.PI
function b(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function txt(s,x,y,z,f=cream,stroke=0,wide=false){c.font='bold '+z+'px DejaVu Sans'+(wide?'':' Mono');c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(stroke){c.strokeStyle=ink;c.lineWidth=stroke;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-sat(x))**3
function tape(x,y,s,t,B){
 c.save();c.translate(x,y);c.scale(s,s)
 b(-167,-94,334,188,ink);b(-162,-99,324,198,ink)
 b(-162,-90,324,180,'#674477');b(-157,-94,314,188,'#a189b2');b(-157,-89,314,180,'#322449')
 for(let k=-84;k<90;k+=5)b(-154,k,308,2,'#251636')
 for(let a of [-147,147])for(let d of [-80,80]){dot(a,d,5,ink);dot(a,d,3,'#b7b1cd');b(a-2,d-1,4,2,ink)}
 b(-138,-79,276,134,ink);b(-134,-75,268,126,cream)
 for(let n=0;n<4;n++)b(-134,-75+7*n,268,7,colors[n])
 b(-129,-68,258,49,ink)
 txt(B?'SIDE B':'SIDE A',0,-44,41,B?lime:aqua,0,true)
 b(-114,-14,228,57,ink)
 for(let u of [-80,80]){dot(u,14,24,'#60426b');dot(u,14,19,cream);dot(u,14,14,ink)
 for(let i=0;i<6;i++){let m=t*3+i*pi/3;dot(u+13*Math.cos(m),14+13*Math.sin(m),3,cream)}}
 b(-46,0,92,27,'#574469');b(-40,4,80,18,'#ab92aa')
 for(let k=-32;k<=32;k+=8)b(k,4,2,k%16?6:12,ink)
 for(let k=0;k<6;k++)b(-108-k*2,56+k*6,216+k*4,6,'#21152f')
 for(let u of [-96,-74,74,96])dot(u,77,6,'#675977')
 txt('MASTER',0,75,17,cream)
 c.restore()
}
function star(x,y,r){b(x-r,y-1,2*r,2,cream);b(x-1,y-r,2,2*r,cream);b(x-2,y-2,4,4,cream)}

 let start=performance.now()
 function render(now){
 if(mode!=='mixing')return
 let sec=v.currentTime
 if(!ok&&(sec>=3.24||v.ended))return eject9()
 let t=sec<3.3?.8+sec:sec<6.3?4.1+(sec-3.3)*.52:sec<29?5.7+(sec-6.3)*.23:11+sec-29
 if(v.ended&&ok)t=13
 let i=Math.floor(t*10),pulse=Math.sin(t*13),play=t<4.1
 const {tall,scale,W,H}=stage10(c,bg)
 const base=c.getTransform()
 function panel(y,z=1){
 c.setTransform(base);c.translate(320,y);c.scale(z,z);c.translate(-320,-180)
 }
 if(tall)panel(160,.93)
 c.drawImage(bg,0,0,640,360)
if(play)for(let x of [98,540]){
c.save();c.beginPath();c.arc(x,267,49,0,7);c.clip();let r=51+2*pulse;c.drawImage(bg,(x-50)*bg.width/640,217*bg.height/360,100*bg.width/640,100*bg.height/360,x-r,267-r,r*2,r*2);c.restore()}
let dark=sat((t-.7)*2)
b(0,0,640,360,'rgba(16,5,40,'+(.41*dark)+')')
b(188,225,264,98,ink)
for(let j=0;j<4;j++){
let x=224+j*64,f=colors[slots[j]]
b(x-28,242,56,37,f);b(x-25,245,50,15,cream);txt(people[slots[j]][0],x,253,12,ink)
b(x-23,260,46,15,ink)
for(let u of [-14,14]){dot(x+u,267,5,cream);dot(x+u,267,3,ink);dot(x+u+3*Math.sin(t*11),267+3*Math.cos(t*11),1,f)}
b(x-8,232,16,4,f)
if(play){c.save();c.globalAlpha=.14;c.beginPath();c.moveTo(x,232);c.lineTo(110+j*105,49);c.lineTo(215+j*105,49);c.fillStyle=f;c.fill();c.restore()}}
if(t<11&&!tall)
b(220,285,200,31,t<.8?lime:ink);if(t<11&&!tall)txt(t<.8?'▶ PLAY MIX':play?'▶ MIXING ...':'■ SIDE A',320,301,20,t<.8?ink:lime)
if(tall)panel(182,.79)
if(t<.8){txt('SIDE A   /   4 OF 4',320,84,26,ink);if(t>.4)dot(333,303,12,'#ffffffaa')}
else if(t<4.1){
txt('4 VOICES   /   1 MIX',320,39,20,cream,5)
for(let k=0;k<84;k++){
let j=Math.floor(k/21),f=colors[slots[j]],h=2+Math.round(ease((t-.8-j*.4)*2)*(12+10*Math.sin(k*.4+t*6)+16*Math.abs(Math.cos(k*5+t*3)))*Math.abs(Math.cos(k*.93+t*4)))
c.shadowColor=f;c.shadowBlur=8;b(110+k*5,96-h,4,2*h,ink);b(111+k*5,97-h,2,2*h-2,f);c.shadowBlur=0}
}else if(t<5.7){
txt('SIDE A',320,53,22,aqua,5);txt('COMPLETE',320,91,45,lime,8,true);txt('4 VOICES RECOVERED',320,130,18,cream,5)
if(t<4.4)for(let j=0;j<11;j++)b(110+Math.sin(j+t*50)*80,25+(j*51+i*20)%114,300,3,colors[j%4])
}

if(t>=5.7&&t<11){
let n=sec<17?0:sec<21?1:sec<26?2:3
b(158,19,324,43,ink)
for(let s of [-1,1])for(let i=0;i<6;i++)b(320+s*(115+6*i),32,4,16,i<4?pink:cream)
dot(218,40,5+1.5*pulse,pink);txt('BRONX FM  /  ON AIR',330,41,17,cream)
for(let k=0;k<37;k++){let h=3+18*Math.abs(Math.cos(k*13+t*7));b(210+k*6,80-h,4,2*h,colors[Math.floor(k/10)])}
txt(n===0?'WHAT':n===1?'WHAT → WHY':n===2?'OPINION → REASON':'FLIP THE TAPE',320,123,n===2?30:36,lime,7,true)
if(tall)panel(302,.61)
b(42,219,556,111,pink);b(47,214,556,111,ink);b(50,217,550,105,cream);b(53,220,544,99,ink)
b(63,202,95,30,lime);txt('DJ / 01',110,218,17,ink)

 let r=cues.filter(a=>a[0]-.14<=sec).pop()
 for(let j=0;j<2;j++){
 let line=r[1+j];c.font='bold 22px DejaVu Sans'
 txt(line,325,253+38*j,Math.min(j?19:22,Math.floor(22*520/Math.max(1,c.measureText(line).width))),j?lime:cream,0,true)
 }
 }
 if(t>=11){
let p=ease((t-11)/1.1),a=pi*sat((t-12.05)/.8),B=a>pi/2
c.setTransform(base);b(-2000,-2000,4640,4360,'rgba(15,4,35,'+.63*p+')')
if(tall)panel(183,.96)
c.save();c.translate(320,267-110*p+Math.sin(t*5)*3)
for(let j=0;j<26;j++){
let m=j*2.4,r=192+Math.sin(j*37+t*3)*36
star(Math.cos(m)*r*1.3,Math.sin(m)*r*.66,p*(2+j%6))}
c.scale(Math.max(.045,Math.abs(Math.cos(a))),1)
tape(0,0,.16+.84*p,t,B);c.restore()
if(B&&t>=12.86){if(tall)panel(95,.76)
txt('THE OTHER SIDE OF THE STORY',320,29,22,cream,5,true)
if(tall)panel(235)
c.shadowColor=lime;c.shadowBlur=9+6*pulse;b(206,284,228,48,lime);c.shadowBlur=0;txt('▶ TAP TO ENTER',320,308,24,ink)}
}

 if(t>=12.86){
 const hit=$('enter9'),dx=overlay.clientWidth*scale/W,dy=overlay.clientHeight*scale/H
 hit.hidden=false
 Object.assign(hit.style,{inset:'auto',transform:'none',left:(overlay.clientWidth/2-170*dx)+'px',top:(overlay.clientHeight/2-126*dy)+'px',width:340*dx+'px',height:(tall?353:284)*dy+'px'})
 if(v.ended){
 const redraw=()=>{if(mode==='mixing')render(performance.now())}
 window.addEventListener('resize',redraw,{once:true});hit.onpointerdown=()=>window.removeEventListener('resize',redraw);return
 }
 }
 requestAnimationFrame(render)
 }
 requestAnimationFrame(render)
}

function mix9(ok){
 mode='mixing'
 $('board').inert=true
 v.pause();v.onended=null
 if(ok)beat.pause();else music8('assets/Deck.mp3',.26)
 v.src=ok?'assets/OnAir.mp3':'assets/Layer.mp3'
 function fail(){
 if(mode!='mixing')return
 overlay.style.display='none';mode='deck';$('board').inert=false
 music8('assets/Deck.mp3',.26)
 $('note').textContent='Tap PLAY MIX again'
 }
 v.onerror=fail
 v.play().then(()=>{if(mode==='mixing'){overlay.style.display='block';animateMix(ok)}}).catch(fail)
}
function eject9(){
 mode='ejecting';overlay.style.display='none';v.pause()
 const q=$('quote');q.innerHTML='<strong>TRY AGAIN!</strong>'
 const tapes=[...$('slots').querySelectorAll('.tape')]
 tapes.forEach((el,i)=>{
 const a=el.getBoundingClientRect(),z=$('tray').children[deckOrder.indexOf(slots[i])].getBoundingClientRect()
 let dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2
 el.style.zIndex=7
 el.animate([{transform:'none'},{transform:'translateY(-15vh) rotate('+(i%2?12:-12)+'deg) scale(1.22)',offset:.4},{transform:'translate('+dx+'px,'+dy+'px)'}],{duration:830,delay:90*i,fill:'forwards'})
 })
 setTimeout(()=>{slots.fill(-1);selected=-1;drawDeck();q.innerHTML='<strong>TRY AGAIN!</strong>';mode='deck';$('board').inert=false},1140)
}
$('enter9').onclick=()=>{
 if(mode!=='mixing')return
 $('enter9').hidden=true;overlay.style.display='none';show('deck');mode='studio'
 const page=document.createElement('iframe')
 page.title='Graffiti OREO Challenge'
 page.style.cssText='position:absolute;inset:0;border:0;width:100%;height:100%;background:#e4e1dc'
 function complete(e){
   if(mode!=='studio'||e.source!==page.contentWindow||e.data!=='otw:oreo:complete')return
   if(location.protocol!=='file:'&&e.origin!==location.origin)return
   window.removeEventListener('message',complete)
   page.remove()
   show('win')
   $('win').insertAdjacentHTML('afterbegin','<div id="pass9">GIVE BOTH SIDES A VOICE<br><small>Show this screen to your teacher.</small></div>')
   $('win').animate([{opacity:0},{opacity:1}],{duration:480})
 }
 window.addEventListener('message',complete)
 page.src='oreo.html'
 $('deck').replaceChildren(page)
 page.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{duration:380})
}

