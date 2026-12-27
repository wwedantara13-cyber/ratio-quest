/* Adaptor multiplayer Ratio Quest untuk hosting sendiri (Firebase Realtime Database, tanpa SDK).
   Versi aman (Tahap 26): bila apiKey diisi di firebase-config.js, semua pemain masuk lewat Firebase
   Authentication (anonim untuk siswa, email dan password untuk guru), kelas hanya aktif setelah guru
   membukanya, dan aturan database (database.rules.json) membatasi siapa boleh menulis apa.
   Bila apiKey kosong, adaptor memakai mode lama (tanpa login, aturan terbuka) dan menampilkan peringatan. */
(function(){
  var C=window.RQ_FIREBASE;
  if(typeof window.claude!=='undefined'||!C||!C.url||/GANTI|PROJECT/i.test(C.url))return;
  var base=String(C.url).replace(/\/+$/,'');
  var KEY=(C.apiKey&&!/GANTI|API/i.test(C.apiKey))?String(C.apiKey):'';
  var SECURE=!!KEY;
  var LIGHT=['n','t','cu','ci','x','y','d','f','a','xp','dn'];
  var AUTH={uid:null,tok:null,ref:null,exp:0,teacher:false,email:''};
  function jf(url,opt){return fetch(url,opt).then(function(r){return r.json().catch(function(){return null}).then(function(j){if(!r.ok){var e=new Error((j&&j.error&&(j.error.message||j.error))||('HTTP '+r.status));e.status=r.status;throw e}return j})})}
  function idt(p,b){return jf('https://identitytoolkit.googleapis.com/v1/accounts:'+p+'?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})}
  function setTok(j){AUTH.tok=j.idToken||j.id_token;AUTH.ref=j.refreshToken||j.refresh_token;AUTH.uid=j.localId||j.user_id||AUTH.uid;AUTH.exp=Date.now()+((+(j.expiresIn||j.expires_in))||3600)*1000-120000}
  function store(){try{if(AUTH.teacher)sessionStorage.setItem('rqfbt',JSON.stringify({r:AUTH.ref,u:AUTH.uid,e:AUTH.email}));else localStorage.setItem('rqfb',JSON.stringify({r:AUTH.ref,u:AUTH.uid}))}catch(e){}}
  function refresh(){return jf('https://securetoken.googleapis.com/v1/token?key='+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(AUTH.ref)}).then(function(j){setTok(j);store();return AUTH.tok})}
  function isTeach(){return jf(base+'/teachers/'+encodeURIComponent(AUTH.uid)+'.json?auth='+encodeURIComponent(AUTH.tok)).then(function(v){return v===true}).catch(function(){return false})}
  var ready=null;
  function init(){if(ready)return ready;ready=(async function(){
    try{var t=JSON.parse(sessionStorage.getItem('rqfbt'));if(t&&t.r){AUTH.ref=t.r;AUTH.uid=t.u;AUTH.email=t.e||'';await refresh();if(await isTeach()){AUTH.teacher=true;return}}}catch(e){}
    AUTH.teacher=false;AUTH.email='';
    try{var s=JSON.parse(localStorage.getItem('rqfb'));if(s&&s.r){AUTH.ref=s.r;AUTH.uid=s.u;await refresh();return}}catch(e){}
    var j=await idt('signUp',{returnSecureToken:true});setTok(j);store()})();
    ready.catch(function(){ready=null});return ready}
  async function tok(){await init();if(Date.now()>AUTH.exp)await refresh();return AUTH.tok}
  async function teacherLogin(email,pw){await init();var P=Object.assign({},AUTH);
    var j=await idt('signInWithPassword',{email:email,password:pw,returnSecureToken:true});setTok(j);AUTH.email=email;
    if(!(await isTeach())){Object.assign(AUTH,P);var e=new Error('BUKAN_GURU');throw e}
    AUTH.teacher=true;store();return true}
  async function teacherLogout(){try{sessionStorage.removeItem('rqfbt')}catch(e){}AUTH={uid:null,tok:null,ref:null,exp:0,teacher:false,email:''};ready=null;await init()}
  async function rq(m,path,body){var t=SECURE?await tok():null;
    return fetch(base+path+'.json'+(t?'?auth='+encodeURIComponent(t):''),{method:m,body:body===undefined?undefined:JSON.stringify(body),keepalive:m==='DELETE'}).then(function(r){return r.ok?r.json().catch(function(){return null}):Promise.reject(r.status)})}
  function applyDeep(R,type,d){var p=(d.path||'/').split('/').filter(Boolean),v=d.data;
    if(!p.length){if(type==='put'){for(var k in R)delete R[k]}Object.assign(R,v||{});return}
    var o=R;for(var i=0;i<p.length-1;i++){o=(o[p[i]]&&typeof o[p[i]]==='object')?o[p[i]]:(o[p[i]]={})}
    var key=p[p.length-1];
    if(type==='put'){if(v==null)delete o[key];else o[key]=v}
    else o[key]=Object.assign((o[key]&&typeof o[key]==='object')?o[key]:{},v||{})}
  async function join(code){
    code=String(code).replace(/[^a-z0-9_.-]/gi,'').slice(0,40);
    if(SECURE)await init();
    var ME=SECURE?AUTH.uid:(Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4));
    var root='/rooms/'+code,R={l:{},s:{},m:{}},H={},peerCbs=[],seen={},off=0,lastL=0,lastSS='',sentL=null,myL=null,myS=null,tL=null,cleaned=false,closed=false,es=null,ivs=[],reTimer=null;
    var nowS=function(){return Date.now()+off};
    if(SECURE&&AUTH.teacher){await rq('PUT',root+'/meta',{open:true,by:ME,ts:{'.sv':'timestamp'}})}
    var first;
    try{first=await rq('PUT',root+'/l/'+ME,{ts:{'.sv':'timestamp'},n:''})}catch(st){var er=new Error(st===401||st===403?'closed':'net');er.code=(st===401||st===403)?'closed':'net';throw er}
    if(first&&first.ts)off=first.ts-Date.now();
    var joinTs=nowS();
    var fire=function(){peerCbs.forEach(function(f){try{f()}catch(e){}})};
    function deliver(){var M=R.m||{};Object.keys(M).forEach(function(topic){var T=M[topic];if(!T||typeof T!=='object')return;Object.keys(T).forEach(function(key){if(seen[key])return;seen[key]=1;var m=T[key];if(!m||typeof m!=='object'||m.from===ME||!(+m.t>=joinTs-1500))return;(H[topic]||[]).forEach(function(f){try{f({data:m.data,sameTab:false,peer:m.from})}catch(e){}})})})}
    function cleanup(){if(cleaned)return;cleaned=true;var now=nowS();
      Object.keys(R.m||{}).forEach(function(t){Object.keys(R.m[t]||{}).forEach(function(k){var m=R.m[t][k];if(m&&+m.t&&now-m.t>60000)rq('DELETE',root+'/m/'+t+'/'+k).catch(function(){})})});
      Object.keys(R.l||{}).forEach(function(id){var l=R.l[id];if(id!==ME&&l&&+l.ts&&now-l.ts>600000){rq('DELETE',root+'/l/'+id).catch(function(){});rq('DELETE',root+'/s/'+id).catch(function(){})}})}
    async function openES(){var t=SECURE?await tok():null;if(closed)return;if(es){try{es.close()}catch(e){}}
      es=new EventSource(base+root+'.json'+(t?'?auth='+encodeURIComponent(t):''));
      ['put','patch'].forEach(function(ty){es.addEventListener(ty,function(e){try{var d=JSON.parse(e.data);applyDeep(R,ty,d);if(ty==='put'&&d.data==null&&(d.path==='/'||d.path==='/l'||d.path==='/l/'+ME))sentL=null;var p0=String(d.path||'/').split('/').filter(Boolean)[0];if(!p0||p0==='m')deliver();fire();if(!p0)setTimeout(cleanup,1500)}catch(x){}})});
      es.addEventListener('auth_revoked',function(){reopen()});
      es.onerror=function(){if(es&&es.readyState===2)reopen()}}
    function reopen(){if(closed||reTimer)return;reTimer=setTimeout(function(){reTimer=null;openES().catch(function(){reopen()})},1500)}
    openES().catch(function(){reopen()});
    function sendL(){if(!myL||closed)return Promise.resolve();lastL=Date.now();
      if(!sentL){sentL=Object.assign({},myL);return rq('PUT',root+'/l/'+ME,Object.assign({ts:{'.sv':'timestamp'}},myL)).catch(function(){sentL=null})}
      var d={ts:{'.sv':'timestamp'}};for(var k in myL){if(k==='f')continue;if(JSON.stringify(myL[k])!==JSON.stringify(sentL[k])){d[k]=myL[k];sentL[k]=myL[k]}}
      return rq('PATCH',root+'/l/'+ME,d).catch(function(){sentL=null})}
    ivs.push(setInterval(fire,5000));
    ivs.push(setInterval(function(){sendL();if(myS&&!closed&&!(R.s&&R.s[ME]))rq('PUT',root+'/s/'+ME,myS).catch(function(){})},10000));
    if(SECURE)ivs.push(setInterval(reopen,40*60000));
    function bye(){try{var t=AUTH.tok?'?auth='+encodeURIComponent(AUTH.tok):'';fetch(base+root+'/l/'+ME+'.json'+t,{method:'DELETE',keepalive:true});fetch(base+root+'/s/'+ME+'.json'+t,{method:'DELETE',keepalive:true})}catch(e){}}
    addEventListener('pagehide',function(){if(!closed)bye()});
    return {
      peers:function(){var now=nowS(),out=[],L=R.l||{},S=R.s||{};Object.keys(L).forEach(function(id){var l=L[id];if(!l||!l.n)return;if(id!==ME&&now-(+l.ts||0)>35000)return;out.push({peer:id,kind:'viewer',sameTab:id===ME,presence:Object.assign({},S[id]||{},l)})});return out},
      presence:function(o){var l={},s={};for(var k in o)(LIGHT.indexOf(k)>=0?l:s)[k]=o[k];myL=l;myS=s;R.l=R.l||{};R.s=R.s||{};R.l[ME]=Object.assign({ts:nowS()},l);R.s[ME]=s;fire();
        var ps=[],js=JSON.stringify(s);if(js!==lastSS){lastSS=js;ps.push(rq('PUT',root+'/s/'+ME,s))}
        var gap=Date.now()-lastL;if(gap>=450)ps.push(sendL());else{clearTimeout(tL);tL=setTimeout(sendL,450-gap)}
        return Promise.all(ps)},
      emit:function(topic,data){return rq('POST',root+'/m/'+topic,{from:ME,t:{'.sv':'timestamp'},data:data}).then(function(r){if(r&&r.name)setTimeout(function(){rq('DELETE',root+'/m/'+topic+'/'+r.name).catch(function(){})},20000);return r})},
      clear:function(){return rq('DELETE',root)},
      leave:function(){if(closed)return;closed=true;ivs.forEach(clearInterval);clearTimeout(tL);clearTimeout(reTimer);try{es&&es.close()}catch(e){}bye()},
      on:function(topic,cb){(H[topic]=H[topic]||[]).push(cb)},
      onPeers:function(cb){peerCbs.push(cb)}
    }}
  window.RQ_SHIM=true;
  window.RQ_FB={secure:SECURE,teacherLogin:teacherLogin,teacherLogout:teacherLogout,isTeacher:function(){return AUTH.teacher},uid:function(){return AUTH.uid}};
  if(!SECURE)try{console.warn('Ratio Quest: apiKey belum diisi di firebase-config.js. Mode lama (aturan database terbuka) dipakai. Lihat PANDUAN-FIREBASE.md.')}catch(e){}
  window.claude={use:async function(name){
    if(name==='room')return {join:join};
    if(name==='user')return {canEdit:async function(){if(SECURE){try{await init()}catch(e){return false}return AUTH.teacher}try{return !!localStorage.getItem('rqt')}catch(e){return false}}};
    return null}};
})();
