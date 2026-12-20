(function(){
var ID='GTM-TF6T7P79',KEY='sw-cookie-consent';
var en=/^en/i.test(document.documentElement.lang||'')||/^\/en(\/|$)/.test(location.pathname)||/-en\.html$/.test(location.pathname);
var T=en?{t:'Cookies and audience measurement',p:'With your consent, this site uses Google Analytics (via Google Tag Manager) to measure its audience. Nothing is loaded before you choose.',a:'Accept',r:'Decline',m:'Cookies',l:'Learn more',u:'/en/#confidentialite'}:{t:'Cookies et mesure d’audience',p:'Avec votre accord, ce site utilise Google Analytics (via Google Tag Manager) pour mesurer son audience. Rien n’est chargé avant votre choix.',a:'Accepter',r:'Refuser',m:'Cookies',l:'En savoir plus',u:'/#confidentialite'};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
function load(){if(window.__gtmLoaded)return;window.__gtmLoaded=1;gtag('consent','update',{analytics_storage:'granted'});dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+ID;document.head.appendChild(s);}
var st=document.createElement('style');
st.textContent='#cc-banner{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;background:#fff;color:#222;border:1px solid #ddd;box-shadow:0 8px 30px rgba(0,0,0,.18);padding:18px 20px;z-index:2147483000;font:15px/1.5 Inter,system-ui,sans-serif;border-radius:4px}#cc-banner strong{display:block;margin-bottom:6px;font-size:16px}#cc-banner p{margin:0 0 12px}#cc-banner a{color:#851C30}#cc-row{display:flex;gap:10px}.cc-b{flex:1;padding:11px 14px;border:1px solid #851C30;background:#fff;color:#851C30;font:inherit;cursor:pointer;border-radius:3px}.cc-b:hover{background:#851C30;color:#fff}#cc-pill{position:fixed;left:12px;bottom:12px;font:12px Inter,system-ui,sans-serif;padding:6px 10px;background:rgba(255,255,255,.92);border:1px solid #ccc;border-radius:999px;z-index:2147482000;cursor:pointer;color:#444}';
document.head.appendChild(st);
function pill(){if(document.getElementById('cc-pill'))return;var b=document.createElement('button');b.id='cc-pill';b.type='button';b.textContent=T.m;b.onclick=banner;document.body.appendChild(b);}
function banner(){var o=document.getElementById('cc-banner');if(o)return;var d=document.createElement('div');d.id='cc-banner';d.setAttribute('role','dialog');d.setAttribute('aria-label',T.t);
d.innerHTML='<strong>'+T.t+'</strong><p>'+T.p+' <a href="'+T.u+'">'+T.l+'</a></p><div id="cc-row"><button type="button" class="cc-b" data-v="denied">'+T.r+'</button><button type="button" class="cc-b" data-v="granted">'+T.a+'</button></div>';
d.addEventListener('click',function(e){var v=e.target&&e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;var prev=get();set(v);d.remove();if(v==='granted'){load();}else if(prev==='granted'){location.reload();return;}pill();});
document.body.appendChild(d);}
var c=get();
if(c==='granted'){load();pill();}else if(c==='denied'){pill();}else{setTimeout(banner,1800);}
})();
