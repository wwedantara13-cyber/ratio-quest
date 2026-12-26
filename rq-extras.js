/* Ratio Quest: tambahan visual, audio, cerita, dan toko (Tahap 27).
   Dimuat SETELAH skrip utama di index.html dan memakai variabel global milik skrip utama
   (X, st, me, MAPS, mons, SC, tone, say, dst). Semua grafis dibuat secara prosedural (aset orisinal). */
(function(){
'use strict';
const G=window;
// ---------- alat dasar ----------
function rngf(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hex(h){const n=parseInt(String(h).replace('#',''),16)||0;return[n>>16&255,n>>8&255,n&255]}
function sh(h,f){const c=hex(h).map(v=>Math.max(0,Math.min(255,Math.round(v*f))));return'rgb('+c.join(',')+')'}
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function circ(g,cx,cy,r,col){g.fillStyle=col;for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y)+.5);g.fillRect(cx-w,cy+y,w*2+1,1)}}
function ell(g,cx,cy,rx,ry,col){g.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.floor(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry)))+.5);g.fillRect(cx-w,cy+y,w*2+1,1)}}
function poly(g,pts,col){g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()}
// rapikan tepi (hilangkan antialias) lalu beri garis tepi 1 piksel agar tampak seperti pixel art
function crisp(src,outline){const w=src.width,h=src.height,g=src.getContext('2d'),d=g.getImageData(0,0,w,h),a=d.data;
  for(let i=0;i<a.length;i+=4)a[i+3]=a[i+3]>=110?255:0;
  const o=cv(w+2,h+2),og=o.getContext('2d'),od=og.createImageData(w+2,h+2),b=od.data,oc=hex(outline||'#1c1c2b');
  const A=(x,y)=>x<0||y<0||x>=w||y>=h?0:a[(y*w+x)*4+3];
  for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const j=((y+1)*(w+2)+(x+1))*4;
    if(A(x,y)){const k=(y*w+x)*4;b[j]=a[k];b[j+1]=a[k+1];b[j+2]=a[k+2];b[j+3]=255}
    else if(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)){b[j]=oc[0];b[j+1]=oc[1];b[j+2]=oc[2];b[j+3]=255}}
  og.putImageData(od,0,0);return o}
function fromMap(map,pal,sc){const h=map.length,w=map[0].length,c=cv(w*sc,h*sc),g=c.getContext('2d');
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=map[y][x];if(!pal[ch])continue;g.fillStyle=pal[ch];g.fillRect(x*sc,y*sc,sc,sc)}return c}
// ---------- sprite monster (7 jenis x 2 bingkai) ----------
const MK={K:'dummy',V:'slime',F:'jamur',C:'bat',L:'flask',M:'rat',T:'imp'};
const MN={K:'Boneka Latihan',V:'Slime Keliru',F:'Jamur Kacau',C:'Kelelawar Kristal',L:'Ooze Takaran',M:'Tikus Penimbun',T:'Imp Kekacauan'};
const SLIME=['..............','..............','....kkkkkk....','...kaaaaaak...','..kaaccaaaak..','..kacaaaaaabk.','.kaaaaaaaaaabk','.kaawwaawwaabk','.kaawewaewaabk','.kaaaaaaaaaabk','.kaaaarraaaabk','.kbaaaaaaaabbk','..kbbbbbbbbbk.','...kkkkkkkkk..'];
const JAMUR=['....kkkkkk....','..kkrrrrrrkk..','.krrrwwrrrrrk.','krrrwwwrrwwrrk','krrrrwwrrwwrrk','krrrrrrrrrrrrk','.kkkkkkkkkkkk.','...kssssssk...','...ksessesk...','...kssssssk...','...kssrrssk...','...kssssssk...','..kkkk..kkkk..','..............'];
function paintMon(kind,f){const c=cv(28,28),g=c.getContext('2d');
 if(kind==='slime'){const t=fromMap(SLIME,{a:'#5fd35f',b:'#2e9b4a',c:'#c4f7b4',w:'#ffffff',e:'#101010',r:'#d94f6a'},2);g.drawImage(t,0,f?1:0)}
 else if(kind==='jamur'){const t=fromMap(JAMUR,{r:'#d94f4f',w:'#fff6e0',s:'#f1deb5',e:'#101010'},2);g.drawImage(t,0,f?1:0)}
 else if(kind==='dummy'){const y=f?1:0;g.fillStyle='#8a5a2b';g.fillRect(13,8,3,18);g.fillRect(7,24,15,3);g.fillRect(5,12,19,3);
   ell(g,14,17+y,7,8,'#d8b46a');ell(g,14,17+y,5,6,'#e6c985');circ(g,14,17+y,5,'#f4f0e6');circ(g,14,17+y,3,'#d94f4f');circ(g,14,17+y,1,'#f4f0e6');
   circ(g,14,7+y,5,'#c9a05a');g.fillStyle='#3a2410';g.fillRect(11,6+y,2,1);g.fillRect(16,6+y,2,1);g.fillRect(12,9+y,5,1);g.fillStyle='#8a5a2b';g.fillRect(10,10+y,9,1)}
 else if(kind==='bat'){const tip=f?20:6;poly(g,[[9,13],[1,tip],[4,13],[3,17],[8,17]],'#5b6bd6');poly(g,[[19,13],[27,tip],[24,13],[25,17],[20,17]],'#5b6bd6');
   poly(g,[[9,14],[3,tip+3],[6,15],[8,16]],'#7fe7ff');poly(g,[[19,14],[25,tip+3],[22,15],[20,16]],'#7fe7ff');
   ell(g,14,16,5,6,'#3b2f7a');circ(g,14,9,4,'#4a3c9a');poly(g,[[10,7],[10,2],[13,6]],'#4a3c9a');poly(g,[[18,7],[18,2],[15,6]],'#4a3c9a');
   g.fillStyle='#ff5a5a';g.fillRect(11,8,2,2);g.fillRect(16,8,2,2);g.fillStyle='#fff';g.fillRect(12,12,1,2);g.fillRect(16,12,1,2);
   poly(g,[[14,15],[16,18],[14,21],[12,18]],'#7fe7ff')}
 else if(kind==='flask'){g.fillStyle='#b9a07a';g.fillRect(11,2,6,3);g.fillStyle='#cfeaf5';g.fillRect(12,5,4,6);poly(g,[[12,10],[4,22],[4,25],[24,25],[24,22],[16,10]],'#cfeaf5');
   poly(g,[[7,17],[21,17],[24,23],[24,25],[4,25],[4,23]],'#3ee67a');g.fillStyle='#9ff5b8';const by=f?0:2;g.fillRect(9,19+by,2,2);g.fillRect(17,21-by,2,2);g.fillRect(13,18+by,1,1);
   g.fillStyle='#101010';g.fillRect(10,21,2,3);g.fillRect(16,21,2,3);g.fillStyle='#fff';g.fillRect(8,13,1,3)}
 else if(kind==='rat'){const lg=f?1:0;g.strokeStyle='#d99a9a';g.lineWidth=2;g.beginPath();g.moveTo(5,21);g.quadraticCurveTo(1,16-lg*3,4,12);g.stroke();
   ell(g,13,19,9,6,'#9a9aa8');ell(g,21,17,5,4,'#aeaebc');circ(g,19,12,3,'#d9a0b0');circ(g,23,12,3,'#d9a0b0');
   g.fillStyle='#101010';g.fillRect(22,16,2,2);g.fillStyle='#e07080';g.fillRect(26,18,2,2);g.fillStyle='#d8d8e0';g.fillRect(8,23+lg,3,3);g.fillRect(16,23-lg,3,3);
   ell(g,10,15,5,4,'#8a5a2b');circ(g,10,14,2,'#f5c542');g.fillStyle='#fff';g.fillRect(24,20,3,1)}
 else{const w=f?3:0;poly(g,[[8,12],[1,6-w],[6,16]],'#4a1d6b');poly(g,[[20,12],[27,6-w],[22,16]],'#4a1d6b');
   ell(g,14,17,6,7,'#8a3fc7');circ(g,14,10,5,'#a35be0');poly(g,[[9,8],[7,1],[12,6]],'#d94f4f');poly(g,[[19,8],[21,1],[16,6]],'#d94f4f');
   g.fillStyle='#ffe34d';g.fillRect(11,9,2,2);g.fillRect(16,9,2,2);g.fillStyle='#fff';g.fillRect(12,13,1,2);g.fillRect(16,13,1,2);
   g.strokeStyle='#8a3fc7';g.lineWidth=2;g.beginPath();g.moveTo(19,22);g.quadraticCurveTo(26,24-w,25,18);g.stroke();poly(g,[[24,16],[27,18],[23,19]],'#d94f4f');
   g.fillStyle='#6e2ea8';g.fillRect(7,17,3,4);g.fillRect(18,17,3,4);g.fillRect(10,23,3,3);g.fillRect(15,23,3,3)}
 return crisp(c)}
const MS={};function msprite(area,f){const k=MK[area]||'slime',key=k+f;return MS[key]||(MS[key]=paintMon(k,f))}
// ---------- NPC unik ----------
const NPCD={
 'Pelatih Ratio':{ci:6,hair:'#3a2410',fx(x,y,t){X.fillStyle='#d9342b';X.fillRect(x+8,y-3,16,3);X.fillRect(x+22,y-2,5,2);X.fillRect(x+23,y,3,3);X.fillStyle='#f5c542';X.fillRect(x+15,y+12,3,4);X.fillStyle='#fff';X.fillRect(x+16,y+11,1,2)}},
 'Raja Ratio':{ci:0,hair:'#cfcfcf',fx(x,y,t){X.fillStyle='#b01f2e';X.fillRect(x+6,y+10,4,16);X.fillRect(x+22,y+10,4,16);X.fillStyle='#f4f0e6';X.fillRect(x+9,y+9,14,3);
   X.fillStyle='#e8e8e8';X.fillRect(x+11,y+7,10,5);X.fillRect(x+13,y+12,6,3);X.fillStyle='#f5c542';X.fillRect(x+8,y-11,16,6);X.fillRect(x+8,y-14,3,4);X.fillRect(x+14,y-15,4,5);X.fillRect(x+21,y-14,3,4);X.fillStyle='#e63946';X.fillRect(x+15,y-10,2,2)}},
 'Penyihir Kristal':{ci:3,hair:'#c7b6ff',fx(x,y,t){X.fillStyle='#5b3aa0';X.beginPath();X.moveTo(x+16,y-26);X.lineTo(x+27,y-3);X.lineTo(x+5,y-3);X.fill();X.fillRect(x+3,y-4,26,3);X.fillStyle='#f5e27a';X.fillRect(x+14,y-14,2,2);X.fillRect(x+19,y-9,2,2);
   X.fillStyle='#8a5a2b';X.fillRect(x+28,y-2,2,30);const gy=Math.sin(t*3)*2;poly(X,[[x+29,y-12+gy],[x+33,y-6+gy],[x+29,y+0+gy],[x+25,y-6+gy]],'#7fe7ff')}},
 'Penjaga Gerbang':{ci:7,hair:'#555',fx(x,y,t){X.fillStyle='#aab4c0';X.fillRect(x+8,y-9,16,7);X.fillRect(x+7,y-4,18,3);X.fillStyle='#7d8794';X.fillRect(x+15,y-3,2,8);X.fillStyle='#d94f4f';X.fillRect(x+15,y-14,3,5);
   X.fillStyle='#8a5a2b';X.fillRect(x+27,y-10,2,42);poly(X,[[x+25,y-9],[x+28,y-18],[x+31,y-9]],'#d8dee6');X.fillStyle='#8f99a6';X.fillRect(x+9,y+10,14,3)}},
 'Profesor Numerik':{ci:2,hair:'#f2f2f2',fx(x,y,t){X.fillStyle='#f4f4f4';circ(X,x+7,y-1,4,'#f4f4f4');circ(X,x+25,y-1,4,'#f4f4f4');circ(X,x+16,y-4,5,'#f4f4f4');
   X.fillStyle='#ffffff';X.fillRect(x+8,y+9,16,14);X.fillStyle='#cfd8e3';X.fillRect(x+15,y+9,2,14);X.strokeStyle='#222';X.lineWidth=1;X.strokeRect(x+9.5,y+2.5,6,5);X.strokeRect(x+16.5,y+2.5,6,5);X.beginPath();X.moveTo(x+15.5,y+5);X.lineTo(x+16.5,y+5);X.stroke();
   X.fillStyle='#e8c34a';X.fillRect(x+22,y+14,7,9);X.fillStyle='#222';X.fillRect(x+23,y+16,5,1);X.fillRect(x+23,y+19,4,1)}},
 'Pedagang Koin':{ci:4,hair:'#6b3b1f',fx(x,y,t){X.fillStyle='#2f9e58';X.fillRect(x+8,y-8,16,5);X.fillRect(x+6,y-4,22,3);circ(X,x+16,y-6,2,'#f5c542');
   X.fillStyle='#8a5a2b';X.fillRect(x+9,y+13,14,10);X.fillStyle='#3a2410';X.fillRect(x+11,y+8,10,2);const b=Math.sin(t*3)*2;circ(X,x+28,y-8+b,4,'#f5c542');circ(X,x+28,y-8+b,2,'#e0a82e');
   ell(X,x+26,y+22,4,5,'#a8773a');X.fillStyle='#f5c542';X.fillRect(x+25,y+19,2,2)}},
 'The Chaos King':{ci:1,hair:'#1a1030',fx(x,y,t){X.fillStyle='#3d1060';X.fillRect(x+5,y+9,4,20);X.fillRect(x+23,y+9,4,20);X.fillRect(x+8,y+9,16,3);
   X.fillStyle='#1a1030';X.fillRect(x+8,y-9,16,6);poly(X,[[x+8,y-9],[x+5,y-20],[x+12,y-9]],'#7a1fa2');poly(X,[[x+24,y-9],[x+27,y-20],[x+20,y-9]],'#7a1fa2');poly(X,[[x+13,y-9],[x+16,y-22],[x+19,y-9]],'#d94f4f');
   X.fillStyle='#ff3b3b';X.fillRect(x+12,y+3,3,2);X.fillRect(x+18,y+3,3,2);
   for(let i=0;i<5;i++){const a=t*2+i*1.3;X.fillStyle=i%2?'rgba(190,80,255,.7)':'rgba(255,70,120,.7)';X.fillRect(x+16+Math.cos(a)*16,y+14+Math.sin(a*1.3)*12,3,3)}}}};
function npcDraw(n,now){const d=NPCD[n.n]||{ci:0,hair:'#555',fx(){}},bob=Math.round(Math.sin(now*2+n.x*1.7));
 const x=n.x*T,y=n.y*T+bob;sprN(x,y,n.c,d.hair,n.n,2,0,0,null,d.ci);d.fx(x,y,now);
 const q=n.q,need=NEED[st.area]||0,kl=(st.kl&&st.kl[st.area])||0;let ic='';
 if(!st.done[q])ic=kl<need?'⚔':'!';
 if(ic){const yy=y-26+Math.round(Math.sin(now*4)*2);X.font='bold 14px sans-serif';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';X.strokeText(ic,x+16,yy);X.fillStyle=ic==='!'?'#ffe34d':'#ff8a80';X.fillText(ic,x+16,yy)}}
// ---------- ubin dunia (dibuat sekali per area) ----------
const TS={};
function tileset(area){if(TS[area])return TS[area];const th=MAPS[area].th,R=rngf(area.charCodeAt(0)*977),S={g:[],p:[],w:[],t:[],h:[]};
 const base=(col,col2,n)=>{const c=cv(T,T),g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,T,T);for(let i=0;i<n;i++){g.fillStyle=R()<.5?col2:sh(col,1.12);g.fillRect(R()*T|0,R()*T|0,R()<.3?2:1,1)}return[c,g]};
 const warm=area==='V'||area==='K'||area==='M',cave=area==='C',lab=area==='L',temple=area==='T',forest=area==='F';
 for(let v=0;v<4;v++){let[c,g]=base(v%2?th.g:sh(th.g,.975),sh(th.g,.85),26);
  if(cave){g.fillStyle=sh(th.g,1.35);for(let i=0;i<3;i++)g.fillRect(R()*28|0,R()*28|0,3,1);g.fillStyle='rgba(120,220,255,.55)';if(v===1)g.fillRect(R()*28|0,R()*28|0,1,1);g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(R()*T,0);g.lineTo(R()*T,T);g.stroke()}
  else if(lab){g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,0,T,1);g.fillRect(0,0,1,T);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,T-1,T,1);g.fillRect(T-1,0,1,T);if(v===2){g.fillStyle='rgba(60,255,170,.35)';g.fillRect(6,6,3,3)}}
  else if(temple){g.fillStyle='rgba(212,175,55,.35)';g.fillRect(0,0,T,1);g.fillRect(0,0,1,T);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(2,2,T-4,1);if(v===3){g.fillStyle='rgba(212,175,55,.5)';g.fillRect(14,14,4,4);g.fillStyle=th.g;g.fillRect(15,15,2,2)}}
  else{for(let i=0;i<5;i++){const bx=R()*28|0,by=4+R()*24|0;g.fillStyle=sh(th.g,.7);g.fillRect(bx,by,1,3);g.fillStyle=sh(th.g,1.25);g.fillRect(bx+1,by-1,1,2)}
   if(area==='V'&&v>=2){const fx=4+R()*22|0,fy=4+R()*22|0;g.fillStyle='#fff';g.fillRect(fx,fy,2,2);g.fillStyle='#ffd84a';g.fillRect(fx,fy,1,1)}
   if(forest&&v===1){const mx=4+R()*20|0,my=8+R()*16|0;g.fillStyle='#f1deb5';g.fillRect(mx+1,my+2,2,3);g.fillStyle='#e0507a';g.fillRect(mx,my,4,2)}
   if(area==='K'&&v===2){g.fillStyle=sh(th.p,1);g.fillRect(6,12,6,3);g.fillRect(8,11,3,1)}}
  S.g.push(c)}
 for(let v=0;v<3;v++){const[c,g]=base(th.p,sh(th.p,.8),30);
  if(area==='M'||temple){g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;for(let r=0;r<4;r++){const yy=r*8+.5;g.beginPath();g.moveTo(0,yy);g.lineTo(T,yy);g.stroke();const off=r%2?8:0;for(let k=0;k<4;k++){g.beginPath();g.moveTo(k*8+off+.5,yy);g.lineTo(k*8+off+.5,yy+8);g.stroke()}}if(temple){g.fillStyle='rgba(255,230,140,.35)';g.fillRect(0,0,T,2)}}
  else if(lab){g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++)g.fillRect(4+i*7,4,3,T-8);g.fillStyle='rgba(120,255,200,.3)';g.fillRect(4,4,T-8,1)}
  else if(cave){g.fillStyle='rgba(120,220,255,.25)';for(let i=0;i<3;i++)g.fillRect(R()*26|0,R()*26|0,5,2)}
  else{for(let i=0;i<5;i++){const px=R()*26|0,py=R()*26|0;ell(g,px+3,py+2,3,2,R()<.5?sh(th.p,.78):sh(th.p,1.15))}g.fillStyle=sh(th.p,.7);g.fillRect(0,0,T,1);g.fillRect(0,T-1,T,1)}
  S.p.push(c)}
 for(let f=0;f<4;f++){const c=cv(T,T),g=c.getContext('2d');g.fillStyle=th.w;g.fillRect(0,0,T,T);
  for(let r=0;r<4;r++){const yy=r*8+((f*2+r*3)%8);g.fillStyle='rgba(255,255,255,.28)';g.fillRect((r*11+f*5)%20,yy%T,10,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect((r*7+f*3)%22,(yy+4)%T,8,1)}
  if(lab){g.fillStyle='rgba(255,255,255,.55)';circ(g,8+f*4,24-f*5,2,'rgba(255,255,255,.55)');circ(g,22-f*2,8+f*3,1,'rgba(255,255,255,.6)')}
  if(cave||temple){g.fillStyle='rgba(255,255,255,.7)';g.fillRect((f*9+5)%28,(f*13+4)%28,2,2)}
  S.w.push(c)}
 for(let v=0;v<2;v++){const c=cv(T,T),g=c.getContext('2d');
  if(cave){const hs=[v?190:280,v?310:170,v?60:230];g.fillStyle='#2b1f55';g.fillRect(0,0,T,T);hs.forEach((h,i)=>{const bx=4+i*9,top=6+(i%2)*5;poly(g,[[bx,28],[bx+4,top],[bx+8,28]],`hsl(${h},80%,58%)`);poly(g,[[bx+4,top],[bx+8,28],[bx+4,28]],`hsl(${h},80%,40%)`);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(bx+3,top+3,1,5)})}
  else if(lab){g.fillStyle='#3a2a58';g.fillRect(0,0,T,T);g.fillStyle='#cfeaf5';g.fillRect(7,4,18,24);g.fillStyle=v?'#ff6fb5':'#3ee67a';g.fillRect(8,12,16,15);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(10,6,2,12);g.fillRect(14,17,2,2);g.fillRect(19,21,2,2);g.fillStyle='#7d8794';g.fillRect(6,2,20,3);g.fillRect(6,27,20,3)}
  else if(area==='M'){g.fillStyle='#6b3b1f';g.fillRect(2,12,28,18);g.fillStyle='#8a5a2b';g.fillRect(3,13,26,7);g.fillStyle='#5a2f16';for(let i=0;i<4;i++)g.fillRect(3,13+i*5,26,1);g.fillStyle='#c0392b';g.fillRect(0,4,T,8);g.fillStyle='#f4f0e6';for(let i=0;i<4;i++)g.fillRect(i*8,4,4,8);g.fillStyle='#f5c542';g.fillRect(12,18,3,3);g.fillRect(18,22,3,3)}
  else if(temple){g.fillStyle='#3a3f80';g.fillRect(0,0,T,T);g.fillStyle='#e8e4f5';g.fillRect(7,3,18,26);g.fillStyle='#cfc9e8';g.fillRect(7,3,4,26);g.fillStyle='#d4af37';g.fillRect(5,1,22,3);g.fillRect(5,28,22,3);g.fillStyle='#8a6bff';g.fillRect(15,10,2,10);g.fillRect(12,14,8,2)}
  else{g.fillStyle='rgba(0,0,0,.22)';ell(g,16,28,11,3,'rgba(0,0,0,.22)');g.fillStyle='#5b3a1a';g.fillRect(14,17,5,12);g.fillStyle='#46290f';g.fillRect(17,17,2,12);
   const cx=16,cy=13;circ(g,cx,cy+2,12,sh(th.t,.62));circ(g,cx-2,cy,11,sh(th.t,.85));circ(g,cx-3,cy-3,8,th.t);circ(g,cx-5,cy-5,3,sh(th.t,1.25));g.fillStyle=sh(th.t,1.35);g.fillRect(cx-4,cy-7,2,1);g.fillRect(cx+3,cy-2,2,1);if(v){g.fillStyle='#e0507a';g.fillRect(cx+4,cy+3,2,2);g.fillRect(cx-8,cy+5,2,2)}}
  S.t.push(c)}
 for(let v=0;v<1;v++){const c=cv(T,T),g=c.getContext('2d');
  if(area==='M'){g.fillStyle='#8a5a2b';g.fillRect(2,10,28,20);g.fillStyle='#f4f0e6';g.fillRect(0,2,T,9);g.fillStyle='#d9342b';for(let i=0;i<4;i++)g.fillRect(i*8,2,4,9);g.fillStyle='#f5d77a';g.fillRect(10,16,12,8);g.fillStyle='#5a2f16';g.fillRect(4,12,2,18);g.fillRect(26,12,2,18)}
  else if(lab){g.fillStyle='#4a3b6a';g.fillRect(2,4,28,26);g.fillStyle='#2b2145';g.fillRect(5,7,22,10);g.fillStyle='#3ee67a';g.fillRect(7,9,8,6);g.fillStyle='#ff6fb5';g.fillRect(17,9,8,6);g.fillStyle='#f5c542';g.fillRect(6,21,4,4);g.fillStyle='#ff5a5a';g.fillRect(14,21,4,4);g.fillStyle='#7fe7ff';g.fillRect(22,21,4,4)}
  else if(temple){g.fillStyle='#d4af37';g.fillRect(8,26,16,4);g.fillStyle='#8d88a8';g.fillRect(10,10,12,16);circ(g,16,7,5,'#a9a4c6');g.fillStyle='#e8e4f5';g.fillRect(9,14,3,10);g.fillStyle='#8a6bff';g.fillRect(15,13,2,6)}
  else{g.fillStyle='#9c6b3a';g.fillRect(2,12,28,18);g.fillStyle='#b98550';g.fillRect(2,12,28,3);poly(g,[[0,13],[16,0],[32,13]],'#c0392b');poly(g,[[16,0],[32,13],[16,13]],'#a22f24');g.fillStyle='#f5d77a';g.fillRect(6,17,6,6);g.fillStyle='#5a3a1a';g.fillRect(19,18,7,12);g.fillStyle='#fff';g.fillRect(8,17,1,6)}
  S.h.push(c)}
 return TS[area]=S}
function drawTiles(now){const M=MAPS[st.area],S=tileset(st.area),th=M.th,fr=Math.floor(now*3)%4;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=M.m[y][x],px=x*T,py=y*T,hv=(x*7+y*13+x*y)%4;
  if(c==='2'){X.drawImage(S.w[(fr+x+y)%4],px,py);continue}
  if(c==='3'){X.drawImage(S.p[(x*5+y*3)%3],px,py);continue}
  X.drawImage(S.g[hv],px,py);
  if(c==='1'){const sw=(st.area==='C'||st.area==='L'||st.area==='M'||st.area==='T')?0:Math.round(Math.sin(now*2+x*.9)*1);X.drawImage(S.t[(x+y)%2],px+sw,py)}
  else if(c==='4')X.drawImage(S.h[0],px,py);
  else if(c==='0'&&(x*7+y*13)%9===0){X.fillStyle=st.area!=='V'?'#7ee8ff':'#ffd84a';X.fillRect(px+10+Math.sin(now*3+x)*2,py+14,4,4)}}}
// ---------- monster di peta ----------
function drawM2(m,now){const S=MAPS[st.area]?st.area:'V',f=Math.floor(now*3+m.x)%2,im=msprite(S,f),chase=now>m.cd&&Math.hypot(me.x-m.x,me.y-m.y)<120;
 const bob=Math.round(Math.sin(now*4+m.x)*2),sq=1+Math.sin(now*4+m.x)*.05;X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(m.x+16,m.y+29,10,4,0,0,7);X.fill();
 X.save();X.imageSmoothingEnabled=false;X.translate(m.x+16+(chase?Math.round(Math.sin(now*30)):0),m.y+29);X.scale(sq,2-sq);X.drawImage(im,-im.width/2,-im.height+bob);X.restore();
 X.font='bold 9px sans-serif';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';const lb='Lv'+lv();X.strokeText(lb,m.x+16,m.y-6);X.fillStyle=chase?'#ff5a5a':'#ffb3a8';X.fillText(lb,m.x+16,m.y-6);
 if(chase){X.font='bold 13px sans-serif';X.strokeText('!',m.x+16,m.y-16);X.fillStyle='#ffe34d';X.fillText('!',m.x+16,m.y-16)}}
// ---------- jejak karakter ----------
const TRL=[];let lx=0,ly=0;
function trailDraw(now){if(!started)return;const t=(st.cu&&st.cu.tr)||0;
 if(t&&(Math.abs(me.x-lx)+Math.abs(me.y-ly)>.6)){for(let i=0;i<2;i++)TRL.push({x:me.x+8+Math.random()*16,y:me.y+26+Math.random()*4,vx:(Math.random()-.5)*.4,vy:t===2?-.5-Math.random()*.6:-.1-Math.random()*.2,l:t===2?18:26,t:t,h:Math.random()*360})}
 lx=me.x;ly=me.y;
 for(let i=TRL.length-1;i>=0;i--){const p=TRL[i];p.x+=p.vx;p.y+=p.vy;if(--p.l<=0){TRL.splice(i,1);continue}
  if(p.t===1){X.fillStyle='#ffe34d';X.fillRect(p.x,p.y-1,1,3);X.fillRect(p.x-1,p.y,3,1)}
  else if(p.t===2){X.fillStyle=p.l>10?'#ff9a2e':'#e8452e';X.fillRect(p.x,p.y,3,3)}
  else{X.fillStyle=`hsl(${(p.h+now*180)%360},90%,60%)`;X.fillRect(p.x,p.y,3,3)}}}
// ---------- kosmetik tambahan (dipakai lewat ovl) ----------
const ovl0=G.ovl;
function ovlX(x,y,d,cu,fr){const b=fr?-1:0;
 if(cu.acc===3){X.fillStyle='#c4202f';if(d===0)X.fillRect(x+8,y+10+b,16,16);else if(d===2){X.fillRect(x+8,y+9+b,16,3);X.fillRect(x+6,y+10+b,4,14);X.fillRect(x+22,y+10+b,4,14);X.fillStyle='#f4f0e6';X.fillRect(x+8,y+9+b,16,1)}else X.fillRect(d===1?x+19:x+7,y+10+b,6,15)}
 if(cu.bag===2){const wy=fr?-2:0;X.fillStyle='#f2f6ff';const L=[[x+9,y+11+b],[x+0,y+3+b+wy],[x+3,y+11+b],[x+1,y+17+b],[x+9,y+18+b]],Rr=L.map(p=>[2*x+32-p[0],p[1]]);
  if(d===2||d===0){poly(X,L,'#f2f6ff');poly(X,Rr,'#f2f6ff');poly(X,[[x+9,y+12+b],[x+2,y+7+b+wy],[x+5,y+13+b]],'#cdd8f5');poly(X,[[x+23,y+12+b],[x+30,y+7+b+wy],[x+27,y+13+b]],'#cdd8f5')}
  else{const s=d===1?Rr:L;poly(X,s,'#f2f6ff')}}
 if(cu.hat===4){X.fillStyle='#aab4c0';X.fillRect(x+8,y-9+b,16,6);X.fillRect(x+7,y-4+b,18,3);X.fillStyle='#7d8794';if(d!==0)X.fillRect(x+15,y-3+b,2,6);X.fillStyle='#d94f4f';X.fillRect(x+15,y-15+b,3,6);X.fillRect(x+18,y-14+b,2,3)}
 if(cu.hat===5){X.fillStyle='#fff';circ(X,x+11,y-10+b,5,'#fff');circ(X,x+16,y-13+b,5,'#fff');circ(X,x+21,y-10+b,5,'#fff');X.fillStyle='#fff';X.fillRect(x+9,y-9+b,14,5);X.fillStyle='#d8dde6';X.fillRect(x+9,y-5+b,14,3)}}
G.ovl=function(x,y,d,cu,fr){if(ovl0)ovl0(x,y,d,cu,fr);ovlX(x,y,d,cu,fr)};
// ---------- animasi pertarungan ----------
const BA={cv:null,g:null,ev:[],mh:3,mx:3,m:null,frac:1,shield:false,run:false,dur:650,last:0,area:'V',
 html(){return'<canvas id="bcv" width="300" height="112" style="width:100%;max-width:360px;display:block;margin:4px auto;border-radius:8px;image-rendering:pixelated" aria-label="Arena pertarungan"></canvas>'},
 items(){const iv=st.inv||{};let h='';if(iv.potion>0)h+=`<button class="alt" data-use="potion">🧪 Ramuan (${iv.potion})</button>`;if(iv.time>0)h+=`<button class="alt" data-use="time">⏱ +8 dtk (${iv.time})</button>`;if(iv.shield>0)h+=`<small>🛡️ Perisai ×${iv.shield} aktif </small>`;return h},
 mount(m,mh,mx){this.cv=document.getElementById('bcv');if(!this.cv)return;this.g=this.cv.getContext('2d');this.m=m;this.mh=mh;this.mx=mx;this.ev=[];this.area=st.area;this.frac=1;if(!this.run){this.run=true;requestAnimationFrame(t=>this.frame(t))}},
 alive(){return !!(this.cv&&document.getElementById('bcv')===this.cv&&!document.getElementById('dlg').classList.contains('hide'))},
 urgent(){return this.alive()&&this.frac<.3},
 play(ok,dbl,fin,shield){const now=performance.now();this.ev.push({ok:ok,dbl:dbl,fin:fin,sh:shield,t:now});this.dur=fin?1050:(ok?650:700)},
 frame(ts){if(!this.alive()){this.run=false;return}const g=this.g,now=ts/1000,M=MAPS[this.area]||MAPS.V,th=M.th,W2=150,H2=56;
  g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
  const sky=g.createLinearGradient(0,0,0,H2);sky.addColorStop(0,sh(th.g,.55));sky.addColorStop(1,sh(th.g,1.05));g.fillStyle=sky;g.fillRect(0,0,W2,H2);
  g.fillStyle=sh(th.p,.9);g.fillRect(0,40,W2,16);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,40,W2,1);for(let i=0;i<8;i++){g.fillStyle='rgba(255,255,255,.08)';g.fillRect((i*23+now*6)%W2,10+(i*7)%20,2,2)}
  const e=this.ev[this.ev.length-1],el=e?performance.now()-e.t:9999;let hx=18,mxp=96,hf=0,mf=0,hflash=0,mflash=0,mdie=0,shk=0,sx=0,sy=0;
  if(e){const k=Math.min(1,el/(e.fin?420:300));
   if(e.ok){hx=18+Math.sin(Math.min(1,el/380)*Math.PI)*44;if(el>150&&el<420){mflash=1;sx=Math.round(Math.sin(el)*2)}if(e.fin==='win'&&el>350)mdie=Math.min(1,(el-350)/600)}
   else{mxp=96-Math.sin(Math.min(1,el/380)*Math.PI)*46;if(el>150&&el<450){if(e.sh)hf=2;else{hflash=1;shk=1}}if(e.fin==='lose'&&el>350)hf=3}}
  if(shk){sx=Math.round(Math.sin(el*.8)*2)}
  const hp0=st&&me?lc(me.ci,st.cu):['#d9534f','#5a3a1a'];
  // pahlawan (X diganti sementara ke kanvas ini)
  const X0=G.__setX;X0(g);try{g.save();g.translate(hx+sx*(shk?1:0),10);if(hf===3){g.translate(0,12);g.rotate(-1.2)}spr(0,0,hp0[0],hp0[1],'',3,now*3*(el<500?1:0),0,st.cu,me.ci);if(hflash&&Math.floor(el/60)%2){g.fillStyle='rgba(255,60,60,.6)';g.fillRect(2,0,28,36)}g.restore()}finally{X0(null)}
  if(hf===2){g.strokeStyle='#7fe7ff';g.lineWidth=1.5;g.beginPath();g.arc(hx+34,24,12,-1.2,1.2);g.stroke();g.font='bold 9px sans-serif';g.fillStyle='#bff3ff';g.fillText('🛡️',hx+30,16)}
  // monster
  const im=msprite(this.area,Math.floor(now*3)%2);g.save();g.translate(mxp+15+(mflash?sx:0),38);g.scale(1,1);g.globalAlpha=1-mdie;const sc=1.35-mdie*.5;g.scale(sc,sc*(1+Math.sin(now*4)*.04));g.drawImage(im,-im.width/2,-im.height);
  if(mflash&&Math.floor(el/60)%2){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-20,-40,40,40)}g.restore();
  // efek tebasan dan angka
  if(e&&e.ok&&el>120&&el<420){const a=(el-120)/300;g.strokeStyle=e.dbl?'#ffb347':'#ffffff';g.lineWidth=2;g.beginPath();g.moveTo(mxp+6,10+a*10);g.lineTo(mxp+26,34+a*8);g.stroke();if(e.dbl){g.strokeStyle='#ff5a2e';g.beginPath();g.moveTo(mxp+26,10+a*10);g.lineTo(mxp+6,34+a*8);g.stroke()}}
  if(e&&el>200&&el<900){const fy=30-(el-200)/30;g.font='bold 11px sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const tx=e.ok?(e.dbl?'-2':'-1'):(e.sh?'🛡️':'-1❤');const px=e.ok?mxp+16:hx+16;g.strokeText(tx,px,fy);g.fillStyle=e.ok?'#ffe34d':'#ff7a7a';g.fillText(tx,px,fy)}
  if(e&&e.fin==='win'&&el>350){for(let i=0;i<10;i++){const a=i*.63,r=(el-350)/12;g.fillStyle=['#ffe34d','#7fe7ff','#ff8a80'][i%3];g.fillRect(mxp+15+Math.cos(a)*r,24+Math.sin(a)*r*.8,2,2)}}
  // bilah nyawa
  const mhp=Math.max(0,this.mh-(e&&e.ok&&el>250?(e.dbl?2:1):0))/this.mx;g.fillStyle='#000';g.fillRect(mxp,3,32,5);g.fillStyle='#e8452e';g.fillRect(mxp+1,4,30*mhp,3);
  const hpf=Math.max(0,Math.min(1,(typeof hp==='number'?hp:5)/(typeof maxhp==='number'?maxhp:5)));g.fillStyle='#000';g.fillRect(hx-1,3,32,5);g.fillStyle='#3fd36b';g.fillRect(hx,4,30*hpf,3);
  g.setTransform(1,0,0,1,0,0);requestAnimationFrame(t=>this.frame(t))}};
// X adalah variabel 'let' pada skrip utama; ubah lewat fungsi ini
G.__setX=function(g){if(g){G.__X0=X;X=g}else{X=G.__X0}};
// ---------- musik adaptif ----------
const MUS={i:0,next:0};let nzb=null;
function kick(){if(!AC||!mus)return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime;o.type='sine';o.frequency.setValueAtTime(150,s);o.frequency.exponentialRampToValueAtTime(45,s+.12);g.gain.setValueAtTime(.12*vm,s);g.gain.exponentialRampToValueAtTime(.001,s+.14);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.15)}
function hat(){if(!AC||!mus)return;if(!nzb){nzb=AC.createBuffer(1,AC.sampleRate*.08,AC.sampleRate);const d=nzb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=6000;s.buffer=nzb;g.gain.setValueAtTime(.05*vm,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.06);s.connect(f);f.connect(g);g.connect(AC.destination);s.start()}
const TP={explore:.45,near:.34,battle:.26,urgent:.18,puzzle:.62,boss:.32};
function moodNow(){if(BA.alive())return BA.urgent()?'urgent':'battle';if(open)return (typeof bossOn!=='undefined'&&bossOn)?'boss':'puzzle';
 let dm=999;for(const m of mons)if(!m.dead)dm=Math.min(dm,Math.hypot(m.x-me.x,m.y-me.y));if(dm<150)return'near';return st.area==='T'?'boss':'explore'}
G.music=function(now){if(!AC||!mus||now<MUS.next)return;const md=moodNow(),s=SC[st.area]||SC.K,i=MUS.i++,n=s[i%8],r=s[0]/2;MUS.mood=md;
 if(md==='explore')tone(n,.4,'triangle',.035,0,1);
 else if(md==='near'){tone(n*.944,.3,'triangle',.04,0,1);if(i%4===0)tone(r,.6,'sawtooth',.02,0,1)}
 else if(md==='battle'||md==='urgent'){tone(n*(md==='urgent'?2:1),.2,'square',.028,0,1);if(i%2===0)kick();else hat();if(i%8===0)tone(r,.5,'sawtooth',.03,0,1)}
 else if(md==='puzzle'){if(i%2===0)tone(n,.9,'sine',.04,0,1);if(i%4===0)tone(r,1.2,'sine',.025,0,1)}
 else{tone(n,.25,'sawtooth',.03,0,1);if(i%2===0)kick();if(i%4===0)tone(r,.5,'sawtooth',.035,0,1);if(i%8===4)tone(n*1.5,.4,'square',.02,0,1)}
 MUS.next=now+TP[md]};
G.stingerWin=function(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.25,'triangle',.09,i*.09));tone(262,.8,'sawtooth',.04,.1)};
G.stingerLose=function(){[392,349,330,262].forEach((f,i)=>tone(f,.3,'sine',.07,i*.16))};
// ---------- cerita antar-area ----------
const STORY={
K:[['Narator','Dahulu, Kerajaan Ratio selalu seimbang berkat Kristal Keseimbangan: panen, takaran ramuan, dan pembagian untung semuanya adil.'],['Narator','Suatu malam, Raja Kekacauan memecahkan kristal itu menjadi lima pecahan dan menyebarkannya ke seluruh negeri. Sejak itu takaran menjadi kacau dan monster bermunculan.'],['Pelatih Ratio','Kamu calon prajurit pilihan. Sebelum berangkat, temukan dulu rahasia perbandingan. Tanpa itu, pedangmu tidak berguna.']],
V:[['Raja Ratio','Selamat datang di Desa Ratio! Sejak kristal pecah, penjaga gerbang selalu salah menakar paket buah.'],['Raja Ratio','Bantu kami, dan pecahan kristal pertama akan menjadi milikmu. Empat pecahan lainnya tersebar ke arah barat.']],
F:[['Narator','Hutan Ajaib dahulu bercahaya indah. Kini jamur dan kristal tumbuh tanpa aturan.'],['Penyihir Kristal','Aku merasakan pecahan kedua di dekat sini. Tetapi jembatan kristal hanya muncul untuk mereka yang paham cara membandingkan.']],
C:[['Narator','Gua Kristal berdenyut samar. Di dalamnya, kristal merah dan biru berserakan tanpa pola.'],['Penjaga Gerbang','Pintu gua tertutup bagi yang menebak-nebak. Hanya bentuk rasio paling sederhana yang bisa membukanya.']],
L:[['Narator','Laboratorium Ramuan berbau aneh. Tabung-tabung bergelembung dan beberapa meledak sendiri.'],['Profesor Numerik','Ramuan penyembuh kerajaan rusak karena takarannya kacau! Bantu aku menemukan takaran yang tepat tanpa merusak campurannya.']],
M:[['Narator','Pasar Ratio ramai, tetapi pedagang saling berteriak soal pembagian untung.'],['Pedagang Koin','Pecahan terakhir ada padaku! Selesaikan dulu sengketa pembagian ini dengan cara yang adil dan pasti.']],
T:[['The Chaos King','Kau membawa lima pecahan? Menarik. Tapi kekacauan jauh lebih kuat daripada angka-angka kecilmu!'],['Narator','Gabungkan semua yang kamu temukan: kenali rasio, sederhanakan, samakan nilainya, dan bagi total dengan adil.']]};
const OUT={v:'🔷 Pecahan Kristal 1/5 bersinar di tanganmu! Pecahan berikutnya ada di Hutan Ajaib, lewat gerbang barat.',f:'🔷 Pecahan Kristal 2/5! Jejak energi berikutnya menuju Gua Kristal di sebelah barat.',c:'🔷 Pecahan Kristal 3/5! Cahayanya mengarah ke Laboratorium Ramuan.',l:'🔷 Pecahan Kristal 4/5! Satu pecahan lagi dipegang Pedagang Koin di Pasar Ratio.',m:'🔷 Pecahan Kristal 5/5! Kelimanya bergetar menuju Kuil Terakhir, tempat The Chaos King menunggu.',t:'🌟 Kelima pecahan menyatu dan Kristal Keseimbangan utuh kembali! Kerajaan Ratio kembali seimbang berkat kamu.'};
const STQ=[];
G.storyOut=function(k){return OUT[k]||''};
G.queueStory=function(a){st.sg=st.sg||{};if(STORY[a]&&!st.sg[a]&&!STQ.includes(a))STQ.push(a)};
G.storyTick=function(){if(!started||open||!STQ.length||ended)return;const a=STQ.shift();st.sg=st.sg||{};st.sg[a]=1;save();storyShow(a,0,false)};
function storyShow(a,i,rep){const P=STORY[a],p=P[i],last=i===P.length-1;
 say(`<h2>📖 ${esc(AN[a]||a)}</h2><p><b>${esc(p[0])}</b></p><p>${esc(p[1])}</p><p style="font-size:.8rem">${P.map((_,j)=>j===i?'●':'○').join(' ')}</p><button id="sn">${last?'Mulai ▶':'Lanjut ▶'}</button>${last?'':'<button class="alt" id="ss">Lewati</button>'}`);
 dbox.onclick=e=>{const id=e.target.id;if(id==='sn'){if(last)(rep?storyBook:close)();else storyShow(a,i+1,rep)}else if(id==='ss')(rep?storyBook:close)()}}
function storyBook(){const n=['v','f','c','l','m'].filter(k=>st.done[k]).length;
 say(`<h2>📖 Cerita</h2><p><b>Pecahan Kristal Keseimbangan: ${n}/5</b></p><p>${'🔷'.repeat(n)}${'⚪'.repeat(5-n)}</p>${Object.keys(STORY).map(a=>st.sg&&st.sg[a]?`<button data-a="${a}">${esc(AN[a]||a)}</button>`:'').join('')||'<p>Belum ada bab yang terbuka.</p>'}<br><button class="alt" id="cx">Tutup</button>`);
 dbox.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cx')close();else if(b.dataset.a)storyShow(b.dataset.a,0,true)}}
G.storyBook=storyBook;
// ---------- toko koin ----------
const SHOP=[
 {id:'potion',n:'🧪 Ramuan Nyawa',d:'Memulihkan 2 ❤️ saat bertarung',p:12},
 {id:'time',n:'⏱ Jam Pasir',d:'Menambah 8 detik saat bertarung',p:8},
 {id:'shield',n:'🛡️ Perisai',d:'Menahan 1 serangan monster (otomatis)',p:18},
 {k:'hat',i:4,n:'🪖 Helm Ksatria',p:40},{k:'hat',i:5,n:'👨‍🍳 Topi Koki',p:30},{k:'bag',i:2,n:'🪽 Sayap Putih',p:60},{k:'acc',i:3,n:'🧣 Jubah Merah',p:45},
 {k:'tr',i:1,n:'⭐ Jejak Bintang',p:35},{k:'tr',i:2,n:'🔥 Jejak Api',p:45},{k:'tr',i:3,n:'🌈 Jejak Pelangi',p:55}];
G.own=function(k,i){return(k==='hat'?i<=3:k==='bag'?i<=1:k==='acc'?i<=2:k==='tr'?i===0:true)||!!(st.own&&st.own[k+i])};
G.absorb=function(){const iv=st.inv;if(iv&&iv.shield>0){iv.shield--;save();return true}return false};
function shop(msg){st.inv=st.inv||{};st.own=st.own||{};
 const row=it=>{const have=it.id?(st.inv[it.id]||0):0,owned=it.k&&st.own[it.k+it.i],can=st.coins>=it.p&&!owned&&(!it.id||have<9);
  return`<div class="pk"><b>${it.n}</b> · ${it.p} 🪙${it.id?` <small>(punya ${have})</small><br><small>${it.d}</small>`:''}<br>${owned?'<small>✔ Dimiliki. Pasang di 🎒 Tas, Ganti penampilan.</small>':`<button data-b="${SHOP.indexOf(it)}" ${can?'':'disabled'}>Beli</button>`}</div>`};
 say(`<h2>🛒 Toko Koin</h2><p>Koinmu: <b>${st.coins}</b> 🪙</p><p style="font-size:.8rem">Barang di toko tidak memberi jawaban benar. Perlengkapan hanya membantu bertahan saat bertarung, dan kosmetik hanya mengubah penampilan.</p><p id="smsg2" style="color:#2a7;min-height:1.2em">${msg||''}</p><h2>Perlengkapan tarung</h2>${SHOP.filter(x=>x.id).map(row).join('')}<h2>Penampilan</h2>${SHOP.filter(x=>x.k).map(row).join('')}<button class="alt" id="cx">Tutup</button>`);
 dbox.onclick=e=>{const b=e.target.closest('button');if(!b)return;au();if(b.id==='cx'){close();return}if(b.dataset.b===undefined||b.disabled)return;
  const it=SHOP[+b.dataset.b];if(st.coins<it.p)return;st.coins-=it.p;
  if(it.id)st.inv[it.id]=Math.min(9,(st.inv[it.id]||0)+1);else{st.own[it.k+it.i]=1;st.cu=st.cu||{h:-1,c:-1,hat:0,bag:0,acc:0};st.cu[it.k]=it.i;lastS=''}
  save();hud();sOk();const sc=dbox.scrollTop;shop('Terbeli: '+it.n+(it.k?' (langsung dipakai)':''));dbox.scrollTop=sc}}
G.shop=shop;
// ---------- pasang ke skrip utama ----------
G.BA=BA;G.drawTiles=drawTiles;G.npcDraw=npcDraw;G.trailDraw=trailDraw;G.drawM=drawM2;G.MN=MN;
const shp=document.getElementById('shp');if(shp)shp.onclick=()=>{au();shop()};
G.RQX={msprite:msprite,tileset:tileset,MK:MK,MN:MN,SHOP:SHOP,STORY:STORY,BA:BA,paintMon:paintMon,NPCD:NPCD,moodNow:moodNow};
})();
