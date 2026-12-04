const heroes=[
 {name:'Giorno Giovanna',stand:'Gold Experience',c1:'#285c43',c2:'#d8a82d',skin:'#d79a70',hair:'#efbd31',power:'Restauração viva'},
 {name:'Bruno Bucciarati',stand:'Sticky Fingers',c1:'#393c78',c2:'#c7ad56',skin:'#ddb18c',hair:'#171723',power:'Portais zipper'},
 {name:'Narancia Ghirga',stand:'Aerosmith',c1:'#4b7891',c2:'#d7c34b',skin:'#ba8067',hair:'#1e2437',power:'Bombardeio aéreo'},
 {name:'Guido Mista',stand:'Sex Pistols',c1:'#83384d',c2:'#d1a52e',skin:'#c68d68',hair:'#9b1e32',power:'Tiros guiados'},
 {name:'Pannacotta Fugo',stand:'Purple Haze',c1:'#64428a',c2:'#d06ca3',skin:'#d0a17d',hair:'#ddd0a8',power:'Nuvem mortal'},
 {name:'Trish Una',stand:'Spice Girl',c1:'#ce4d73',c2:'#64a6b6',skin:'#e4bd9a',hair:'#edc36e',power:'Suavização'},
 {name:'Jean Pierre Polnareff',stand:'Silver Chariot',c1:'#9b8a72',c2:'#c13e42',skin:'#ba8465',hair:'#a8bbc3',power:'Velocidade de lâmina'},
 {name:'Protagonista',stand:'Passione Resolve',c1:'#612f54',c2:'#e4a52d',skin:'#c58f69',hair:'#e5cfad',power:'Determinação'}
];
const enemies=[
 {name:'Pericolo',stand:'—',hp:105,c1:'#3d4a55',c2:'#777',ability:'Mandato'},
 {name:'Mario Zucchero',stand:'Soft Machine',hp:125,c1:'#4c7a88',c2:'#d0aa54',ability:'Flexão'},
 {name:'Sale',stand:'Kraft Work',hp:125,c1:'#8c7c45',c2:'#e0c56e',ability:'Objetos fixos'},
 {name:'Pesci',stand:'Beach Boy',hp:145,c1:'#316b77',c2:'#edb35d',ability:'Linha fatal'},
 {name:'Prosciutto',stand:'The Grateful Dead',hp:165,c1:'#5c4f78',c2:'#c68a42',ability:'Envelhecimento'},
 {name:'Pesci + Prosciutto',stand:'Dupla fatal',hp:190,c1:'#244e5c',c2:'#a15151',ability:'Cerco'},
 {name:'Ghiaccio',stand:'White Album',hp:180,c1:'#8aacc1',c2:'#3c6680',ability:'Congelamento'},
 {name:'Melone',stand:'Baby Face',hp:175,c1:'#853d63',c2:'#3d7d68',ability:'Clonagem'},
 {name:'Formaggio',stand:'Little Feet',hp:155,c1:'#6d5a86',c2:'#c06a43',ability:'Encolhimento'},
 {name:'Illuso',stand:'Man in the Mirror',hp:175,c1:'#394661',c2:'#d6a64c',ability:'Espelho'},
 {name:'Risotto Nero',stand:'Metallica',hp:220,c1:'#536162',c2:'#b04343',ability:'Metal vivo'},
 {name:'Cioccolata',stand:'Green Day',hp:225,c1:'#407c58',c2:'#a2cc75',ability:'Moldagem verde'},
 {name:'Secco',stand:'Oasis',hp:210,c1:'#6f6e50',c2:'#4c9c66',ability:'Matriz viva'},
 {name:'Doppio',stand:'Epitaph',hp:230,c1:'#d1b3b9',c2:'#6f8b77',ability:'Previsão'},
 {name:'Diavolo',stand:'King Crimson',hp:280,c1:'#b64942',c2:'#9c9ca3',ability:'Tempo apagado'},
 {name:'Boss Supremo',stand:'King Crimson Requiem',hp:340,c1:'#8e2737',c2:'#d1bc6b',ability:'Destino absoluto'}
];
const codex=[
 ['Gold Experience','Giorno','‡'],['Sticky Fingers','Bucciarati','↗'],['Aerosmith','Narancia','✈'],['Sex Pistols','Mista','◎'],['Purple Haze','Fugo','☣'],['Spice Girl','Trish','✦'],['Silver Chariot','Polnareff','†'],['Moody Blues','Abbacchio','↻'],['Soft Machine','Zucchero','~'],['Kraft Work','Sale','Ⅱ'],['Beach Boy','Pesci','ↄ'],['Grateful Dead','Prosciutto','⌛'],['White Album','Ghiaccio','❄'],['Baby Face','Melone','♟'],['Man in the Mirror','Illuso','◈'],['Metallica','Risotto','Fe'],['Green Day','Cioccolata','♧'],['Oasis','Secco','≈'],['Epitaph','Doppio','◉'],['King Crimson','Diavolo','CR'],['Silver Chariot Requiem','Polnareff','☥'],['Chariot • Requiem','Ultimate','∞']
];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const canvas=$('#game'),ctx=canvas.getContext('2d');
let W,H,selected=0,mode='story',stage=0,fight=null,keys={},sound=true;
function resize(){const dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',resize);resize();

function show(id){$$('.screen').forEach(s=>s.classList.remove('active'));$('#'+id).classList.add('active');$('#backBtn').style.display=id==='menu'?'none':'block'}
function renderRoster(){
 $('#rosterGrid').innerHTML=heroes.map((h,i)=>`<button class="fighter ${i===selected?'selected':''}" data-i="${i}" style="--c1:${h.c1};--c2:${h.c2};--skin:${h.skin};--hair:${h.hair}"><div class="portrait"></div><div class="fighter-info"><small>${h.power}</small><b>${h.stand}</b></div></button>`).join('');
 $$('.fighter').forEach(b=>b.onclick=()=>{selected=+b.dataset.i;renderRoster()});
}
function renderCodex(){const palette=['#315a59','#6d3d65','#b3a34a','#7b4f91','#4c7779','#bd5a64','#8d784a','#8c3e35'];
 $('#codexGrid').innerHTML=codex.map((s,i)=>`<article class="stand-card" style="--c1:${palette[i%palette.length]};--c2:#171615"><i>${s[2]}</i><b>${s[0]}</b><small>${s[1]}</small></article>`).join('')}
renderCodex();
show('menu');

$$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;if(mode==='codex'){show('codex');return}stage=0;renderRoster();show('roster')});
$('#backBtn').onclick=()=>{if($('#fight').classList.contains('active')){cancelAnimationFrame(fight.raf);show('roster')}else if($('#roster').classList.contains('active')||$('#codex').classList.contains('active'))show('menu')};
$('#soundBtn').onclick=()=>{sound=!sound;$('#soundBtn').textContent=sound?'◖))':'◖×'};
$('#startFight').onclick=startFight;

function startFight(){
 show('fight');
 const h=heroes[selected],e=enemies[stage%enemies.length];
 $('#fight').innerHTML=`<div class="fight-hud"><div class="hpbox"><div class="name-row"><b>${h.stand}</b><span>YOU</span></div><div class="hpbar"><div id="php" class="hpfill"></div></div></div><div id="timer" class="timer">60</div><div class="hpbox"><div class="name-row"><span>${e.name}</span><b>${e.stand}</b></div><div class="hpbar"><div id="ehp" class="hpfill"></div></div></div></div><div style="flex:1"></div><div class="fight-footer"><div class="phase" id="phase">${e.name} • ${e.ability}</div><div class="controls-help"><kbd>A</kbd> atacar <kbd>S</kbd> stand <kbd>G</kbd> defender</div></div>`;
 fight={h,e,px:W*.22,ex:W*.78,py:H*.66,ey:H*.66,php:240,maxph:240,ehp:e.hp,maxehp:e.hp,time:60,last:performance.now(),cool:0,ecool:0,flash:0,raf:0,ended:false};
 fightLoop(performance.now());
}

const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyJ:'attack',KeyK:'special',KeyL:'block'};
addEventListener('keydown',e=>{const k=keyMap[e.code];if(k)keys[k]=true;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Space'].includes(e.key))e.prevent()});
addEventListener('keyup',e=>{const k=keyMap[e.code];if(k)keys[k]=false});
$$('[data-key]').forEach(b=>{const k=b.dataset.key;for(const ev of ['pointerdown','touchstart'])b.addEventListener(ev,e=>{e.prevent();keys[k]=true},{passive:false});for(const ev of ['pointerup','pointercancel','touchend'])b.addEventListener(ev,e=>{e.prevent();keys[k]=false},{passive:false})});

function fightLoop(now){if(!fight||fight.ended)return;const dt=Math.min((now-fight.last)/1000,.032);fight.last=now;update(dt);draw();fight.raf=requestAnimationFrame(fightLoop)}
function update(dt){const f=fight;if(!f)return;
 f.time-=dt;f.cool-=dt;f.ecool-=dt;f.flash-=dt;
 const speed=Math.min(W*.28,300)*dt;if(keys.left)f.px-=speed;if(keys.right)f.px+=speed;if(keys.up)f.py-=speed*.7;if(keys.down)f.py+=speed*.7;
 f.px=Math.max(W*.05,Math.min(W*.45,f.px));f.py=Math.max(H*.38,Math.min(H*.78,f.py));
 // Enemy AI
 const dx=f.px-f.ex,dy=f.py-f.ey,dist=Math.hypot(dx,dy);if(dist>W*.09){f.ex+=Math.sign(dx)*Math.min(W*.11,145)*dt;f.ey+=Math.sign(dy)*80*dt}else if(f.ecool<=0){const dmg=mode==='boss'?12:7+stage*.45;f.ecool=1.25-Math.min(stage*.025,.45);if(!keys.block){f.php-=dmg;if(f.php<0)f.php=0}else f.php-=dmg*.18}
 f.ey=Math.max(H*.38,Math.min(H*.78,f.ey));
 if(keys.attack&&f.cool<=0){f.cool=.28;hit(10+Math.floor(stage*.5))}
 if(keys.special&&f.cool<=0){f.cool=.75;hit(18+Math.floor(stage*.8));f.flash=.18}
 $('#php').style.width=(f.php/f.maxph*100)+'%';$('#ehp').style.width=(f.ehp/f.maxehp*100)+'%';$('#timer').textContent=Math.max(0,Math.ceil(f.time));
 if(f.ehp<=0)winFight();else if(f.php<=0||f.time<=0)loseFight();
}
function hit(dmg){const f=fight;if(Math.abs(f.px-f.ex)<W*.20){f.ehp-=dmg;f.flash=.12}}
function endOverlay(title,text,button){fight.ended=true;cancelAnimationFrame(fight.raf);$('#fight').innerHTML+=`<div id="overlay" style="position:absolute;inset:48px 28px 24px;background:rgba(10,10,9,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><div class="eyebrow">${text}</div><h2 style="font-family:Anton;font-size:70px;margin:0">${title}</h2><button class="primary" id="again" style="align-self:center;margin-top:30px">${button} →</button></div>`;$('#again').onclick=()=>{if(title.includes('VITÓRIA')){stage++;if(stage>=enemies.length){stage=0;show('menu')}else startFight()}else startFight()}}
function winFight(){const f=fight;if(f.ended)return;if(stage===enemies.length-1)endOverlay('Jornada concluída','Todos os inimigos derrotados','Nova jornada');else endOverlay('Vitória','Stand confirmada','Próximo confronto')}
function loseFight(){endOverlay('Derrota','O destino não foi vencido','Tentar novamente')}

function draw(){const f=fight;if(!f)return;ctx.clearRect(0,0,W,H);
 // atmospheric arena
 const grd=ctx.createLinearGradient(0,0,0,H);grd.addColorStop(0,'#b69a67');grd.addColorStop(.55,'#4c5149');grd.addColorStop(1,'#252a27');ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#1e2522';ctx.beginPath();ctx.moveTo(0,H*.62);ctx.lineTo(W,H*.48);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
 ctx.strokeStyle='rgba(238,213,151,.14)';ctx.lineWidth=2;for(let i=0;i<12;i++){ctx.beginPath();ctx.moveTo(i*W/11,H*.62-i*1.5);ctx.lineTo(i*W/11-80,H);ctx.stroke()} 
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(f.px,f.py+42,55,14,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(f.ex,f.ey+42,55,14,0,0,Math.PI*2);ctx.fill();
 drawFighter(f.px,f.py,f.h,false);drawFighter(f.ex,f.ey,f.e,true);
 if(f.flash>0){ctx.fillStyle='rgba(255,232,125,.18)';ctx.fillRect(0,0,W,H)}
}
function drawFighter(x,y,h,en){
 ctx.save();ctx.translate(x,y);ctx.scale(en?-1:1,1);
 ctx.fillStyle='#17171a';ctx.fillRect(-28,-5,56,72);ctx.fillStyle=h.c1||'#333';ctx.beginPath();ctx.moveTo(-34,10);ctx.lineTo(0,-58);ctx.lineTo(34,10);ctx.lineTo(22,62);ctx.lineTo(-22,62);ctx.closePath();ctx.fill();
 ctx.fillStyle=h.c2||'#bd4245';ctx.beginPath();ctx.moveTo(-26,15);ctx.lineTo(26,15);ctx.lineTo(18,52);ctx.lineTo(-18,52);ctx.closePath();ctx.fill();
 ctx.fillStyle=h.skin||'#d7a37e';ctx.beginPath();ctx.arc(0,-68,24,0,Math.PI*2);ctx.fill();ctx.fillStyle=h.hair||'#7f493b';ctx.beginPath();ctx.moveTo(-24,-80);ctx.lineTo(-15,-102);ctx.lineTo(15,-102);ctx.lineTo(24,-80);ctx.quadraticCurveTo(0,-96,-24,-80);ctx.fill();
 ctx.strokeStyle='#eee6bd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-28,0);ctx.lineTo(-55,-35);ctx.moveTo(28,0);ctx.lineTo(55,-35);ctx.stroke();ctx.restore();
}
