(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* theme */
$('#th').onclick=function(){var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark'};
/* hero light follows pointer */
addEventListener('pointermove',function(e){var b=$('#beam');b.style.setProperty('--x',e.clientX+'px');b.style.setProperty('--y',e.clientY+'px')});
/* typing */
var roles=['Web Developer','Website Designer','Graphic Designer','Photographer','Videographer','Content Creator'],ri=0,ci=0,del=0;
(function ty(){var w=roles[ri];if(rm){$('#t').textContent=w;return}ci+=del?-1:1;$('#t').textContent=w.slice(0,ci);var d=del?35:85;if(!del&&ci===w.length){del=1;d=1400}else if(del&&!ci){del=0;ri=(ri+1)%roles.length;d=300}setTimeout(ty,d)})();
/* old work grid, no longer on the page */
if(false){
var W=[['Aurum Jewelers','Web design','linear-gradient(135deg,#2563eb,#0a1030)'],['Nova identity','Branding','radial-gradient(circle at 30% 30%,#93b4ff,#2563eb 50%,#050816)'],['Night series','Photography','linear-gradient(160deg,#111827,#2563eb 120%)'],['Pulse festival recap','Videography','conic-gradient(from 200deg at 60% 40%,#050816,#2563eb,#050816)'],['Kora poster pack','Graphic design','linear-gradient(45deg,#f3f5fb 0 40%,#2563eb 40% 70%,#050816 70%)'],['Tidal store','Web design','linear-gradient(120deg,#1d4ed8,#60a5fa)'],['Ember studio','Branding','radial-gradient(circle at 70% 70%,#2563eb,#0a0e1a 70%)'],['Harbor portraits','Photography','linear-gradient(200deg,#cbd5e1,#2563eb 60%,#020617)']];
var g=$('#g');g.innerHTML=W.map(function(w,i){return '<button class="t r" data-c="'+w[1]+'" data-i="'+i+'" style="--a:'+w[2]+'"><span>'+w[1]+'</span><div><h3>'+w[0]+'</h3><p>View details</p></div></button>'}).join('');
$('#f').onclick=function(e){var b=e.target.closest('button');if(!b)return;$$('#f button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.t').forEach(function(t){t.hidden=!(b.dataset.f==='all'||t.dataset.c===b.dataset.f)})};
g.onclick=function(e){var t=e.target.closest('.t');if(!t)return;var w=W[t.dataset.i];$('#da').style.setProperty('--a',w[2]);$('#dt').textContent=w[0];$('#dc').textContent=w[1]+'. A placeholder project: swap in your own images, brief and results.';var l=$('#dl');l.hidden=w[1]!=='Web design';l.href='https://demo.opencart.com';$('#d').showModal()};
$('#dx').onclick=function(){$('#d').close()};
$('#d').onclick=function(e){if(e.target===this)this.close()};
}
/* skills */
var S={HTML:95,CSS:92,JavaScript:88,'UI/UX':90,Figma:85,WordPress:80,Photoshop:90,Illustrator:82,'Premiere Pro':85,'After Effects':72,Photography:90,Videography:86,CapCut:88,'AI tools':84};
$('#b').innerHTML=Object.keys(S).map(function(k){return '<div class="bar" style="--w:'+S[k]+'%"><b>'+k+'<span>'+S[k]+'%</span></b><i></i></div>'}).join('');
/* reveal + counters + bars */
function cnt(el){var n=+el.dataset.n,s=null;(function f(t){s=s||t;var p=Math.min((t-s)/1500,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p===1?'+':'');if(p<1)requestAnimationFrame(f)})(performance.now())}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('on');$$('[data-n]',e.target);if(e.target.querySelectorAll)[].forEach.call(e.target.querySelectorAll('[data-n]'),cnt);io.unobserve(e.target)})},{threshold:.15});
$$('.r,.bar').forEach(function(el){io.observe(el)});
/* reviews */
var R=[['My customers now find me on Google and orders come in on WhatsApp every day.','Chiamaka N., Zara Beauty, Lagos'],['He delivered the website before the date we agreed. Very professional.','Emeka O., Warri'],['The logo and flyers made my shop look like a real brand.','Blessing A., Asaba']],ix=0,tm;
function show(i){ix=(i+R.length)%R.length;$('#q').innerHTML='<em aria-label="5 out of 5 stars">★★★★★</em><p>'+R[ix][0]+'</p><small>'+R[ix][1]+'</small>'}
function au(){clearInterval(tm);if(!rm)tm=setInterval(function(){show(ix+1)},6000)}
$('#p').onclick=function(){show(ix-1);au()};$('#x').onclick=function(){show(ix+1);au()};show(0);au();
/* form */
$('#fm').onsubmit=async function(e){
 e.preventDefault();
 var f=e.target,status=$('#n'),button=f.querySelector('button[type="submit"]'),ok=true;
 ['name','email','message'].forEach(function(n){var el=f.elements.namedItem(n),v=el.value.trim(),bad=!v||(n==='email'&&!/^\S+@\S+\.\S+$/.test(v));el.classList.toggle('bad',bad);if(bad)ok=false});
 if(!ok){status.textContent='Add your name, a valid email and a message.';return}
 if(f.action.indexOf('/YOUR_FORM_ID')!==-1){status.textContent='Form setup is almost done: replace YOUR_FORM_ID in the form action with your Formspree form ID.';return}
 var originalText=button.textContent;
 button.disabled=true;button.textContent='Sending...';status.textContent='';
 try{
  var response=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('Formspree returned HTTP '+response.status);
  f.reset();status.textContent='Thank you for contacting Mr White. We will get back to you as soon as possible.';
 }catch(error){
  console.error('Contact form submission failed:',error);
  status.textContent='Sorry, your message could not be sent. Please try again or email ask4mrwhite@gmail.com.';
 }finally{
  button.disabled=false;button.textContent=originalText;
 }
};
/* progress bar, header state, cursor ring, magnetic buttons */
var pg=document.createElement('div');pg.id='pg';document.body.appendChild(pg);
var hd=$('header');
addEventListener('scroll',function(){var h=document.documentElement;pg.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';hd.classList.toggle('s',h.scrollTop>40)},{passive:true});
if(!rm&&matchMedia('(hover:hover)').matches){
 var c=document.createElement('div');c.className='cur';document.body.appendChild(c);
 var cx=0,cy=0,tx=0,ty=0;
 addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;c.style.opacity=1});
 (function lp(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;c.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(lp)})();
 document.addEventListener('pointerover',function(e){c.classList.toggle('big',!!e.target.closest('a,button,summary'))});
 $$('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.2)+'px '+((e.clientY-r.top-r.height/2)*.3)+'px'});b.addEventListener('pointerleave',function(){b.style.translate=''})});
}
})();