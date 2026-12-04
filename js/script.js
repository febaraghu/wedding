(function(){
  var body=document.body,intro=document.getElementById('intro'),started=false;
  document.getElementById('openBtn').addEventListener('click',function(){
    intro.classList.add('open');
    setTimeout(function(){body.classList.remove('locked');window.scrollTo(0,0);watch()},900);
    burst();
  });

  /* reveal on scroll */
  function watch(){
    var els=document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
    els.forEach(function(e){io.observe(e)});
  }

  /* countdown – IST */
  var target=new Date('2027-01-18T10:30:00+05:30').getTime();
  function pad(n){return n<10?'0'+n:''+n}
  function tick(){
    var d=target-Date.now();
    if(d<=0){document.getElementById('timer').style.display='none';document.getElementById('done').style.display='block';return}
    document.getElementById('dd').textContent=Math.floor(d/864e5);
    document.getElementById('hh').textContent=pad(Math.floor(d%864e5/36e5));
    document.getElementById('mm').textContent=pad(Math.floor(d%36e5/6e4));
    document.getElementById('ss').textContent=pad(Math.floor(d%6e4/1e3));
  }
  tick();setInterval(tick,1000);

  /* petals + gold particles */
  var cv=document.getElementById('fx'),cx=cv.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,2);
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var small=innerWidth<640,N=small?16:30,M=small?22:40,items=[];
  function petal(){return{t:0,x:Math.random()*W,y:-20-Math.random()*H,s:6+Math.random()*9,v:.6+Math.random()*.9,sw:Math.random()*6,sp:.01+Math.random()*.02,r:Math.random()*6,rs:(Math.random()-.5)*.04,c:['#c43a55','#e07a8f','#f2b6c1','#8f1d3a'][Math.floor(Math.random()*4)]}}
  function dust(){return{t:1,x:Math.random()*W,y:Math.random()*H,s:.8+Math.random()*2,v:.15+Math.random()*.3,p:Math.random()*6}}
  for(var i=0;i<N;i++){var p=petal();p.y=Math.random()*H;items.push(p)}
  for(i=0;i<M;i++)items.push(dust());
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function frame(){
    cx.clearRect(0,0,W,H);
    for(var i=0;i<items.length;i++){var o=items[i];
      if(o.t===0){
        o.y+=o.v;o.sw+=o.sp;o.x+=Math.sin(o.sw)*.7;o.r+=o.rs;
        if(o.y>H+20){Object.assign(o,petal());o.y=-20}
        cx.save();cx.translate(o.x,o.y);cx.rotate(o.r);cx.globalAlpha=.8;cx.fillStyle=o.c;
        cx.beginPath();cx.moveTo(0,-o.s);cx.bezierCurveTo(o.s,-o.s*.5,o.s*.7,o.s,0,o.s*.6);cx.bezierCurveTo(-o.s*.7,o.s,-o.s,-o.s*.5,0,-o.s);cx.fill();cx.restore();
      }else{
        o.y-=o.v;o.p+=.03;if(o.y<-5){o.y=H+5;o.x=Math.random()*W}
        cx.globalAlpha=.35+.4*Math.sin(o.p);cx.fillStyle='#e6c97a';cx.shadowColor='#e6c97a';cx.shadowBlur=8;
        cx.beginPath();cx.arc(o.x,o.y,o.s,0,6.283);cx.fill();cx.shadowBlur=0;
      }
    }
    requestAnimationFrame(frame);
  }
  if(!reduce)frame();
  function burst(){if(reduce)return;for(var i=0;i<14;i++){var p=petal();p.y=-10-Math.random()*60;items.push(p)}setTimeout(function(){items.splice(N+M,14)},14000)}
})();
