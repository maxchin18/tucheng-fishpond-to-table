(function(){
var V='?v='+(window.SITE_V||'');var D=window.DECK||[];var i=0;var img=document.getElementById('simg'),cnt=document.getElementById('scount'),ttl=document.getElementById('stitle'),
tv=document.getElementById('stext'),th=document.getElementById('thumbs'),stage=document.getElementById('stage'),viewer=document.getElementById('viewer');
// 海浪版：只在封面與章節頁（DECK 的 wave=1）顯示下緣海浪；系統設定「減少動態」時預設關閉，按鈕可隨時開關
var sbox=document.getElementById('sbox'),tw=document.getElementById('twave'),mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null;
function savedWave(){try{return localStorage.getItem('tc-wave')}catch(e){return null}}
var waveOn=savedWave()?savedWave()==='on':!(mq&&mq.matches);
function applyWave(){var s=D[i];sbox.classList.toggle('wv',!!(waveOn&&s&&s.wave&&img.complete&&img.naturalWidth));tw.setAttribute('aria-pressed',waveOn?'true':'false');tw.textContent=waveOn?'海浪動畫：開':'海浪動畫：關'}
img.addEventListener('load',applyWave);
tw.onclick=function(){waveOn=!waveOn;try{localStorage.setItem('tc-wave',waveOn?'on':'off')}catch(e){}applyWave()};
if(mq){var onMq=function(){if(!savedWave()){waveOn=!mq.matches;applyWave()}};if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq)}
function pad(n){return (n<10?'0':'')+n}
function show(k,push){if(k<0||k>=D.length)return;i=k;var s=D[i];sbox.classList.remove('wv');img.src='slides/s'+pad(s.n)+'.webp'+V;applyWave();img.alt='第'+s.n+'頁：'+s.title;
cnt.textContent=s.n+' / '+D.length;ttl.textContent=s.title;
var h='<h3>第'+s.n+'頁　'+esc(s.title)+'</h3><ul>';s.text.forEach(function(t){h+='<li>'+esc(t)+'</li>'});tv.innerHTML=h+'</ul>';
[].forEach.call(th.children,function(b,j){b.classList.toggle('on',j===i);if(j===i&&push!==false){b.scrollIntoView({block:'nearest',inline:'center'})}});
if(push!==false&&history.replaceState)history.replaceState(null,'','#s'+s.n);
var n=new Image();if(i+1<D.length)n.src='slides/s'+pad(D[i+1].n)+'.webp'+V;}
function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
D.forEach(function(s,j){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','第'+s.n+'頁 '+s.title);
b.innerHTML='<img loading="lazy" src="slides/thumbs/s'+pad(s.n)+'.webp'+V+'" alt="">';b.onclick=function(){show(j)};th.appendChild(b)});
document.getElementById('prev').onclick=function(){show(i-1)};document.getElementById('next').onclick=function(){show(i+1)};
document.getElementById('ttext').onclick=function(){var h=tv.hidden;tv.hidden=!h;this.setAttribute('aria-pressed',h?'true':'false');this.textContent=h?'隱藏文字版':'文字版'};
document.getElementById('fs').onclick=function(){if(document.fullscreenElement){document.exitFullscreen()}else if(viewer.requestFullscreen){viewer.requestFullscreen()}};
document.addEventListener('keydown',function(e){if(/INPUT|TEXTAREA/.test(e.target.tagName))return;var r=viewer.getBoundingClientRect();var vis=r.bottom>0&&r.top<innerHeight;if(!vis&&!document.fullscreenElement)return;
if(e.key==='ArrowRight'||e.key==='PageDown'){show(i+1);e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='PageUp'){show(i-1);e.preventDefault()}});
var x0=null,y0=null;stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){show(dx<0?i+1:i-1)}x0=null},{passive:true});
stage.addEventListener('click',function(e){var r=stage.getBoundingClientRect();show(e.clientX-r.left>r.width/2?i+1:i-1)});
var m=location.hash.match(/^#s(\d+)$/);show(m?Math.min(D.length,Math.max(1,+m[1]))-1:0,!!m);
window.addEventListener('hashchange',function(){var h=location.hash.match(/^#s(\d+)$/);if(h){show(Math.min(D.length,Math.max(1,+h[1]))-1,false);viewer.scrollIntoView({behavior:'smooth',block:'start'})}});
// 影片：點了才載入；file:// 開啟時改開新分頁
var local=location.protocol==='file:';
[].forEach.call(document.querySelectorAll('.facade[data-vid]'),function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-vid');
if(local){window.open('https://www.youtube.com/watch?v='+v,'_blank','noopener');return}
var f=document.createElement('iframe');f.className='frame';f.src='https://www.youtube-nocookie.com/embed/'+v+'?autoplay=1&rel=0';f.title=b.getAttribute('data-title');
f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f)})});
// 3D：點了才載入，載入失敗保留靜態圖
var b3=document.getElementById('load3d');if(b3){b3.onclick=function(){var box=document.getElementById('fish3d');var f=document.createElement('iframe');
f.src=b3.getAttribute('data-src');f.title='台灣鯛3D全魚解剖（可旋轉）';f.loading='lazy';f.allow='fullscreen';box.innerHTML='';box.appendChild(f);
var p=document.createElement('p');p.className='lead';p.innerHTML='若畫面沒有出現，請改用 <a href="'+b3.getAttribute('data-src')+'" target="_blank" rel="noopener">新分頁開啟3D台灣鯛</a>。';box.after(p)}}
})();
