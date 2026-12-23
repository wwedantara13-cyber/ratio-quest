/* Adaptor multiplayer Ratio Quest untuk hosting sendiri (Firebase Realtime Database, tanpa SDK).
   Aktif hanya bila firebase-config.js diisi dan halaman tidak berjalan di Claude. */
(function(){
  var C=window.RQ_FIREBASE;
  if(typeof window.claude!=='undefined'||!C||!C.url||/GANTI|PROJECT/i.test(C.url))return;
  var base=String(C.url).replace(/\/+$/,'');
  var LIGHT=['n','t','cu','ci','x','y','d','f','a','xp','dn'];
  var ME=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
  function rq(m,path,body){return fetch(base+path+'.json',{method:m,body:body===undefined?undefined:JSON.stringify(body),keepalive:m==='DELETE'}).then(function(r){return r.ok?r.json().catch(function(){return null}):Promise.reject(r.status)})}
  function stream(path,onEvt,query){var es=new EventSource(base+path+'.json'+(query||''));['put','patch'].forEach(function(t){es.addEventListener(t,function(e){try{onEvt(t,JSON.parse(e.data))}catch(x){}})});return es}
  function applyTo(M,type,d){var p=(d.path||'/').split('/').filter(Boolean),v=d.data;
    if(!p.length){if(type==='put'){for(var k in M)delete M[k]}Object.assign(M,v||{});return}
    if(p.length===1){if(v==null)delete M[p[0]];else if(type==='put')M[p[0]]=v;else M[p[0]]=Object.assign(M[p[0]]||{},v);return}
    var o=M[p[0]]||(M[p[0]]={});if(v==null)delete o[p[1]];else o[p[1]]=v}
  async function join(code){
    code=String(code).replace(/[^a-z0-9_.-]/gi,'').slice(0,40);
    var root='/rooms/'+code,PL={},PS={},H={},peerCbs=[],topics={},off=0,lastL=0,lastSS='',myL=null,tL=null;
    var nowS=function(){return Date.now()+off};
    var first=await rq('PUT',root+'/l/'+ME,{ts:{'.sv':'timestamp'},n:''});
    if(first&&first.ts)off=first.ts-Date.now();
    var joinTs=nowS();
    var fire=function(){peerCbs.forEach(function(f){try{f()}catch(e){}})};
    stream(root+'/l',function(t,d){applyTo(PL,t,d);fire()});
    stream(root+'/s',function(t,d){applyTo(PS,t,d);fire()});
    setInterval(fire,5000);
    function sendL(){if(!myL)return Promise.resolve();lastL=Date.now();return rq('PUT',root+'/l/'+ME,Object.assign({ts:{'.sv':'timestamp'}},myL)).catch(function(){})}
    setInterval(sendL,10000);
    addEventListener('pagehide',function(){try{fetch(base+root+'/l/'+ME+'.json',{method:'DELETE',keepalive:true});fetch(base+root+'/s/'+ME+'.json',{method:'DELETE',keepalive:true})}catch(e){}});
    function listen(topic){if(topics[topic])return;var seen={};topics[topic]=1;
      var deliver=function(key,m){if(!m||typeof m!=='object'||seen[key])return;seen[key]=1;if(m.from===ME)return;if(!(+m.t>=joinTs-1500))return;(H[topic]||[]).forEach(function(f){try{f({data:m.data,sameTab:false,peer:m.from})}catch(e){}})};
      stream(root+'/m/'+topic,function(t,d){var p=(d.path||'/').split('/').filter(Boolean),v=d.data;if(!p.length){if(v&&typeof v==='object')Object.keys(v).forEach(function(k){deliver(k,v[k])})}else if(p.length===1)deliver(p[0],v)},'?orderBy=%22%24key%22&limitToLast=30')}
    return {
      peers:function(){var now=nowS(),out=[];Object.keys(PL).forEach(function(id){var l=PL[id];if(!l||!l.n)return;if(id!==ME&&now-(+l.ts||0)>35000)return;out.push({peer:id,kind:'viewer',sameTab:id===ME,presence:Object.assign({},PS[id]||{},l)})});return out},
      presence:function(o){var l={},s={};for(var k in o)(LIGHT.indexOf(k)>=0?l:s)[k]=o[k];myL=l;PL[ME]=Object.assign({ts:nowS()},l);PS[ME]=s;fire();
        var ps=[],js=JSON.stringify(s);if(js!==lastSS){lastSS=js;ps.push(rq('PUT',root+'/s/'+ME,s))}
        var gap=Date.now()-lastL;if(gap>=600)ps.push(sendL());else{clearTimeout(tL);tL=setTimeout(sendL,600-gap)}
        return Promise.all(ps)},
      emit:function(topic,data){listen(topic);return rq('POST',root+'/m/'+topic,{from:ME,t:{'.sv':'timestamp'},data:data})},
      on:function(topic,cb){listen(topic);(H[topic]=H[topic]||[]).push(cb)},
      onPeers:function(cb){peerCbs.push(cb)}
    }}
  window.RQ_SHIM=true;
  window.claude={use:async function(name){
    if(name==='room')return {join:join};
    if(name==='user')return {canEdit:async function(){try{return !!localStorage.getItem('rqt')}catch(e){return false}}};
    return null}};
})();
