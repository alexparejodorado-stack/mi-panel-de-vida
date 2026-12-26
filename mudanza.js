/* Página que queda en la dirección antigua: lleva los datos de este dispositivo a la nueva */
(function(){
var N='https://mipaneldevida.web.app',K='panelvida-v1',q=null,w=null,tm=null;
function $(i){return document.getElementById(i)}
function di(t){$('st').textContent=t}
try{q=JSON.parse(localStorage.getItem(K))}catch(e){}
if(q&&typeof q==='object'&&!Array.isArray(q)){
  var cu=!!(q._sy&&q._sy.uid),hay=cu||Object.keys(q).some(function(k){var x=q[k];return k==='name'?!!x:Array.isArray(x)&&x.length>0});
  if(hay){$('nada').hidden=true;$(cu?'cuenta':'sin').hidden=false;$('copia').hidden=false}
}
function datos(){var o=Object.assign({},q);['_sy','cons','health','gp'].forEach(function(k){delete o[k]});return JSON.stringify(o)}
$('lleva').addEventListener('click',function(){
  w=window.open(N+'/?mudanza=1','_blank');
  if(!w){di('El navegador no ha dejado abrir la dirección nueva. Descarga una copia y restáurala allí.');return}
  di('Llevando tus datos…');clearTimeout(tm);tm=setTimeout(function(){di('La dirección nueva no responde. Inténtalo otra vez o descarga una copia.')},20000)});
addEventListener('message',function(e){
  if(e.origin!==N||!w||e.source!==w||!e.data)return;var a=e.data.que;
  if(a==='listo'){w.postMessage({que:'panel',j:datos()},N);return}
  clearTimeout(tm);
  if(a==='hecho')di('Hecho. Tus datos ya están en la dirección nueva. A partir de ahora, usa solo esa.');
  else if(a==='ocupado')di('En la dirección nueva ya hay datos, así que no los hemos cambiado. Si quieres los de aquí, descarga una copia y restáurala allí.');
  else if(a==='mal')di('No se han podido leer los datos. Descarga una copia y guárdala.')});
$('baja').addEventListener('click',function(){
  var a=document.createElement('a'),u=URL.createObjectURL(new Blob([datos()],{type:'application/json'}));a.href=u;a.download='mi-panel-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
