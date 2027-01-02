/* JEE-Forge quest engine. A chapter file calls Quest({...}) with its own levels.
   Every level: guess, try (simulator), understand (steps), prove it (new numbers each time). */
const $=q=>document.querySelector(q),fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,
 pick=a=>a[Math.random()*a.length|0],rad=x=>x*Math.PI/180,n1=x=>(Math.abs(x)<.05?0:x).toFixed(1).replace('.0','').replace('-','−');
const arrow=(x,y,X,Y,c,w=5)=>{const l=Math.hypot(X-x,Y-y);if(l<5)return'';const a=Math.atan2(Y-y,X-x),h=Math.min(14,l*.5),p=t=>`${X-h*1.1*Math.cos(a+t)},${Y-h*1.1*Math.sin(a+t)}`;
 return`<line x1="${x}" y1="${y}" x2="${X-h*Math.cos(a)}" y2="${Y-h*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${X},${Y} ${p(.5)} ${p(-.5)}" fill="${c}"/>`};
const txt=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`,poly=(f,a,b,n=60)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n).map(v=>v.toFixed(1)).join(' ')).map((p,i)=>(i?'L':'M')+p).join('');
function Quest(G){
 const L=G.levels,N=L.length,K='jee-forge-'+G.key,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let st={at:0,stars:L.map(()=>0),xp:0,got:{},free:false,note:''},S,stage,step,ci,miss,q,boss,raf=0;
 const lev=()=>L[st.at],save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch{}},open=i=>st.free||i===0||st.stars[i-1]>0,
  earn=(k,n)=>{if(!st.got[k]){st.got[k]=n;st.xp+=n}save();top()};
 $('#map').style.setProperty('--n',N);
 function top(){const k=st.stars.filter(Boolean).length;$('#xp').innerHTML=`<b>${st.xp}</b> points<br>${G.rank[k]}`;
  $('#map').innerHTML=L.map((l,i)=>`<button data-l="${i}" class="${st.stars[i]?'done':''}" aria-current="${i===st.at}" ${open(i)?'':'disabled'} aria-label="${l.boss?'Boss':'Stage '+(i+1)}, ${l.n}, ${st.stars[i]} stars">${l.boss?'Boss':i+1+` <em>${l.n}</em>`}<i>${'★'.repeat(st.stars[i])}</i></button>`).join('')}
 /* simulator: f runs from 0 to 1 */
 function draw(f=0){const l=lev();$('#riv').innerHTML=l.draw(S,f,{stage,boss,k:x=>S.T*x});$('#read').innerHTML=l.read(S,f,boss).map(x=>`<span>${x[0]}<b>${x[1]}</b></span>`).join('')}
 function pic(){const e=$('#pic');if(e&&lev().pic)e.innerHTML=lev().pic(S)}
 function launch(){cancelAnimationFrame(raf);const l=lev();l.calc(S);$('#run').disabled=true;const D=still?0:(l.sec||3.2)*1e3;let t0=0;
  const f=n=>{t0||=n;const p=D?Math.min(1,(n-t0)/D):1;draw(p);if(p<1)raf=requestAnimationFrame(f);else{S.log.push(l.keep?l.keep(S):{});$('#run').disabled=false;land()}};raf=requestAnimationFrame(f)}
 function land(){const l=lev();if(l.boss){$('#say').innerHTML=l.freed;return}
  const ok=l.ok(S);$('#say').innerHTML=ok?l.hit:l.miss(S);if(ok&&stage===1){earn(st.at+'t',20);stage=2;lesson(true)}}
 function sliders(){const d=lev().sl||{};$('#sl').innerHTML=Object.keys(d).map(k=>`<label class="sl" for="s-${k}"><span>${d[k][0]}</span><b id="o-${k}">${S[k]}${d[k][4]}</b><input type="range" id="s-${k}" min="${d[k][1]}" max="${d[k][2]}" step="${d[k][3]}" value="${S[k]}"></label>`).join('');
  for(const k in d)$('#s-'+k).oninput=e=>set(k,+e.target.value)}
 function set(k,v){cancelAnimationFrame(raf);$('#run').disabled=stage<1;S[k]=v;$('#o-'+k).textContent=v+lev().sl[k][4];for(const i of['#s-'+k,'#p-'+k])if($(i))$(i).value=v;lev().calc(S);draw();pic()}
 /* lesson */
 const opts=(o,id)=>`<div class="op" id="${id}">${o.map((x,i)=>`<button data-i="${i}">${x}</button>`).join('')}</div>`;
 function choose(id,c,right,wrong,once){$('#'+id).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=+b.dataset.i===c;b.className=ok?'y':'n';b.disabled=true;
  if(ok||once){[...$('#'+id).children].forEach((x,i)=>{x.disabled=true;if(i===c)x.className='y'});right(ok)}else wrong()}}
 function lesson(scroll){const l=lev();$('main').dataset.s=stage;if(l.boss)return bossv();const sk=l.pic&&l.sync;
  let h=`<h2>Stage ${st.at+1}: ${l.n}</h2><div class="c"><p>${l.story}</p><h3>Guess</h3><p>${l.guess.q}</p>${opts(l.guess.o,'gs')}<div id="gf"></div></div>`;
  if(stage>0)h+=`<div class="c" id="c1"><h3>Try</h3><p>${l.go}</p><p class="${stage>1?'fb y':''}">${stage>1?l.hit:'Launch as often as you like.'}</p></div>`;
  if(stage>1)h+=`<div class="c" id="c2"><h3>Understand</h3>${l.pic?`<svg id="pic" viewBox="0 0 400 240" role="img" aria-label="${l.alt}"></svg>`:''}${sk?`<label for="p-${sk}">${l.sl[sk][0]}: the picture moves</label><input type="range" id="p-${sk}" min="${l.sl[sk][1]}" max="${l.sl[sk][2]}" step="${l.sl[sk][3]}" value="${S[sk]}">`:''}<div id="stp"></div></div>`;
  if(stage>2)h+=`<div class="c" id="c3"></div>`;$('#les').innerHTML=h;
  if(stage>0){[...$('#gs').children].forEach((x,i)=>{x.disabled=true;if(i===l.guess.c)x.className='y'});$('#gf').innerHTML=`<div class="fb">${l.guess.r}</div>`}
  else choose('gs',l.guess.c,ok=>{earn(st.at+'g',10);stage=1;$('#run').disabled=false;lesson();$('#gf').innerHTML=`<div class="fb ${ok?'y':''}">${ok?'Good instinct.':'A brave guess counts too: +10.'} ${l.guess.r}</div>`;$('#say').innerHTML='<b>Your turn.</b> '+l.go;draw();if(innerWidth<1000)$('#sim').scrollIntoView({behavior:still?'auto':'smooth'})},0,true);
  if(stage>1){pic();if(sk)$('#p-'+sk).oninput=e=>set(sk,+e.target.value);steps()}
  if(stage>2)check();if(scroll)$('#c'+stage)?.scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}
 function steps(){const l=lev(),M=l.steps.length,s=l.steps[step];$('#stp').innerHTML=l.steps.slice(0,step+1).map((s,i)=>`<div class="st"><b>Step ${i+1}.</b> ${s.p}${s.q?`<p>${s.q}</p>${i<step?`<div class="fb y">${s.o[s.c]}. ${s.r}</div>`:opts(s.o,'sq')+'<div id="sf"></div>'}`:''}</div>`).join('')+(step>=M?`<div class="res">${l.res}</div>${l.link?`<p>${l.link}</p>`:''}`:s.q?'':`<button class="go" id="nx">${step===M-1?'I got it':'Next step'}</button>`);
  const nx=()=>{step++;if(step>=M&&stage<3){earn(st.at+'s',20);stage=3;ci=0;miss=0;q=null;return lesson(true)}steps()};
  if(s?.q)choose('sq',s.c,nx,()=>$('#sf').innerHTML='<div class="fb n">Not this one. Look at the picture and try again.</div>');else if(s)$('#nx').onclick=nx}
 function ask(box,c,win){box.innerHTML+=`<p>${c.q}</p><form class="row" id="fa"><input id="ans" type="text" inputmode="decimal" autocomplete="off" aria-label="Your answer in ${c.u}"> ${c.u} <button class="go">Check</button><button type="button" id="hi">Hint</button></form><div id="af" role="status"></div>`;
  let n=0;const F=$('#af');$('#hi').onclick=()=>{miss++;F.innerHTML=`<div class="fb">${c.h}</div>`};
  $('#fa').onsubmit=e=>{e.preventDefault();const v=parseFloat($('#ans').value.replace(',','.').replace('−','-'));if(isNaN(v)){F.innerHTML='<div class="fb">Type a number.</div>';return}
   const near=(a,b)=>Math.abs(a-b)<=Math.max(.02*Math.abs(b),.05);
   if(near(v,c.a)){$('#fa').remove();F.innerHTML=`<div class="fb y"><b>${n1(c.a)} ${c.u}. Right.</b> ${c.s}</div>`;win()}
   else{n++;miss++;const t=c.t.find(t=>near(v,t[0])&&!near(t[0],c.a));F.innerHTML=`<div class="fb n">${t?t[1]:'Not yet. '+c.h}</div>${n>1?'<button id="sh">Show the solution and give me new numbers</button>':''}`;
    if(n>1)$('#sh').onclick=()=>{F.innerHTML=`<div class="fb">${c.s}</div><button class="go" id="nw">Try with new numbers</button>`;$('#fa').remove();$('#nw').onclick=()=>{q=null;c.again()}}}}}
 const stars=()=>miss?miss>2?1:2:3,win=s=>{st.stars[st.at]=Math.max(st.stars[st.at],s);earn(st.at+'c'+s,20*s);save();top()};
 function check(){const l=lev(),e=$('#c3');q=q||l.ck[ci]();q.again=check;e.innerHTML=`<h3>Prove it${l.ck.length>1?` (${ci+1} of ${l.ck.length})`:''}</h3>`;
  ask(e,q,()=>{ci++;q=null;if(ci<l.ck.length){$('#af').innerHTML+='<button class="go" id="nq">Next question</button>';$('#nq').onclick=check}else{const s=stars();win(s);$('#af').innerHTML+=`<p><span class="big">${'★'.repeat(s)}</span> ${s===3?'No hint, no miss.':'Come back tomorrow and win three stars with new numbers.'}</p><button class="go" id="nl">${L[st.at+1]?.boss?'Face the boss':'Next stage'}</button> <button id="re">Again, new numbers</button>`;$('#nl').onclick=()=>level(st.at+1,true);$('#re').onclick=()=>{ci=0;miss=0;q=null;check()}}})}
 /* boss */
 function newboss(){boss=lev().make(S);boss.hp=boss.hits.length;S.log=[];ci=0;miss=0;lev().calc(S);draw()}
 function bossv(){$('#les').innerHTML=`<h2>Boss: ${lev().n}</h2><div class="c">${boss.text}</div><div class="c" id="bq"></div>`;hit()}
 function hit(){const e=$('#bq'),c=boss.hits[ci];c.again=()=>{newboss();bossv()};e.innerHTML='';ask(e,c,()=>{ci++;boss.hp--;draw();if(boss.hp){$('#af').innerHTML+='<button class="go" id="nq">Next hit</button>';$('#nq').onclick=hit}else end()})}
 function end(){const s=stars();win(s);$('main').dataset.s=1;$('#run').disabled=false;$('#say').textContent=lev().won;
  $('#les').innerHTML=`<h2>${st.stars.every(Boolean)?G.rank[N]:'Boss beaten'} <span class="big">${'★'.repeat(s)}</span></h2><div class="c"><h3>What just happened</h3>${boss.hits.map((h,i)=>`<div class="st"><b>${i+1}.</b> ${h.s}</div>`).join('')}<div class="res">${G.idea}</div></div>
  <div class="c"><h3>Teach it</h3><label for="note">${G.teach.q}</label><textarea id="note"></textarea><p><button id="cmp">Compare</button></p><div id="cf"></div></div><div class="c"><h3>${G.reward.t}</h3><p>${G.reward.p}</p></div><div><button class="go" id="rb">Fight again, new numbers</button></div>`;
  $('#note').value=st.note;$('#note').oninput=e=>{st.note=e.target.value;save()};$('#cmp').onclick=()=>$('#cf').innerHTML=`<div class="fb">${G.teach.a}</div>`;$('#rb').onclick=()=>level(st.at)}
 function level(i,scroll){cancelAnimationFrame(raf);st.at=i;const l=L[i];S={...l.v,log:[]};stage=0;step=0;ci=0;miss=0;q=null;boss={hp:0};
  $('#key').innerHTML=l.key||'';$('#run').textContent=l.btn||'Launch';if(l.boss)newboss();sliders();l.calc(S);draw();top();lesson();save();$('#run').disabled=true;$('#say').textContent=l.boss?l.wait:'First make your guess, then it is your turn.';
  if(scroll)scrollTo({top:0,behavior:still?'auto':'smooth'})}
 $('#run').onclick=launch;$('#map').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)level(+b.dataset.l)};
 $('#free').onclick=()=>{st.free=true;save();top();$('#free').textContent='All stages are open.'};
 const start=d=>{try{const o=d?.xp>=0?d:JSON.parse(localStorage.getItem(K));if(o?.stars?.length===N)st={...st,...o}}catch{}level(open(st.at)?st.at:0)};
 window.claude?.hot?.snapshot?.(()=>st);window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
 window.__q=()=>({q,boss,ci,S,stage,step,st});
}
