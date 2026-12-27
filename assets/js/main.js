(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var CL=['#C9A227','#E2C462','#A33A52','#D9C9CC'];
function og(){var it=[].slice.call(document.querySelectorAll('#og-i input:checked')),v=it.reduce(function(a,x){return a+(+x.value);},0),big=it.some(function(x){return x.dataset.l==='2'&&+x.value>=3;});
 var b=big||v>7?['Tote or work bag',260,170,'A structured tote with a padded laptop sleeve']:v>3.5?['Shoulder bag',230,150,'A medium shoulder bag with one zipped section']:v>1.5?['Crossbody',200,130,'A crossbody with a back slip pocket']:['Clutch or wallet on chain',170,100,'A slim clutch for evenings'];
 $('og-b').textContent=b[0];$('og-v').textContent='About '+v.toFixed(1)+' litres of space needed';var bg=$('og-bag');bg.setAttribute('width',b[1]);bg.setAttribute('height',b[2]);bg.setAttribute('x',150-b[1]/2);bg.setAttribute('y',210-b[2]);
 var zones=[[],[],[],[]];it.forEach(function(x){zones[+x.dataset.l].push(x.nextElementSibling.textContent);});var names=['Front slip pocket','Inner zip pocket','Main compartment','Outer or open section'];
 var g='',zx=150-b[1]/2+12,zw=(b[1]-24)/4;zones.forEach(function(z,i){if(!z.length)return;g+='<rect x="'+(zx+i*zw+2)+'" y="'+(216-b[2]+16)+'" width="'+(zw-4)+'" height="'+(b[2]-30)+'" rx="6" fill="'+CL[i]+'" opacity=".85"/>';});$('og-in').innerHTML=g;
 $('og-l').innerHTML=zones.map(function(z,i){return z.length?'<li><span>'+names[i]+'</span><b>'+z.join(', ')+'</b></li>':'';}).join('')+'<li><span>Suggested</span><b>'+b[3]+'</b></li>';}
if($('og-i')){[].slice.call(document.querySelectorAll('#og-i input')).forEach(function(x){x.addEventListener('change',og);});og();}
var L=0,U=0,C=0;var LT=[['Smooth calf',[6,3],'Wipe with a soft dry cloth','Cream conditioner, thin layer'],['Pebbled',[8,4],'Wipe with a damp cloth, dry well','Light conditioner, worked into the grain'],['Suede',[4,6],'Brush with a suede brush','Suede protector spray instead of conditioner'],['Patent',[4,12],'Wipe smudges with a soft damp cloth','Patent cleaner, no oily conditioner'],['Embossed',[6,4],'Wipe gently, avoid scrubbing the pattern','Light conditioner, sparingly']];
function cr(){var t=LT[L],f=[1,2,4][U],cl=t[1][0]*f,co=Math.max(1,Math.round(t[1][1]*(U===2?1.5:1)*(C===1?.6:C===2?1.2:1)));var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 $('cr-m').innerHTML=M.map(function(m,i){var dots='';if(i%co===0)dots+='<i style="background:#C9A227;animation-delay:'+(i*40)+'ms"></i>';if(cl<=4||i%Math.max(1,Math.round(cl/4))===0)dots+='<i style="background:#E9D9DC;animation-delay:'+(i*40+20)+'ms"></i>';if((i===2||i===8)&&(L===2||C===2))dots+='<i style="background:#A33A52"></i>';return '<div>'+m+dots+'</div>';}).join('');
 $('cr-x').innerHTML=[['Clean','Every '+cl+' weeks. '+t[2]],['Condition','Every '+co+' month'+(co>1?'s':'')+'. '+t[3]],['Protect',(L===2||C===2)?'Water repellent spray in spring and autumn':'Protector spray once or twice a year'],['Climate tip',C===1?'Dry air: condition more often to stop cracking':C===2?'Humid air: store with silica gel to prevent mould':'Store in a cool, airy cupboard'],['Key','Gold = condition, pale = clean, red = protect']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('cr-l')){grp('cr-l',function(v){L=+v;},cr);grp('cr-u',function(v){U=+v;},cr);grp('cr-c',function(v){C=+v;},cr);cr();}
})();
