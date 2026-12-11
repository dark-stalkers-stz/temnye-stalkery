// Кастомный курсор: на сенсорных экранах отключается автоматически.
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
if (window.matchMedia('(pointer:fine)').matches) {
  let x = innerWidth/2, y = innerHeight/2, rx=x, ry=y;
  addEventListener('mousemove', e => { x=e.clientX; y=e.clientY; dot.style.left=x+'px'; dot.style.top=y+'px'; });
  function follow(){ rx+=(x-rx)*.16; ry+=(y-ry)*.16; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(follow); }
  follow();
}

// Небольшие искры, без внешних библиотек.
const canvas = document.getElementById('embers');
const ctx = canvas.getContext('2d');
let w,h,particles=[];
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';}
addEventListener('resize',resize); resize();
function spawn(){return {x:Math.random()*w,y:h+Math.random()*h*.2,vx:(Math.random()-.5)*.35,vy:-(.25+Math.random()*.8),life:Math.random()*180+80,size:Math.random()*1.7+.4};}
for(let i=0;i<55;i++){let p=spawn();p.y=Math.random()*h;particles.push(p)}
function animate(){
  ctx.clearRect(0,0,w,h);
  particles.forEach((p,i)=>{
    p.x+=p.vx*devicePixelRatio;p.y+=p.vy*devicePixelRatio;p.life--;
    ctx.fillStyle=`rgba(190,205,145,${Math.min(.65,p.life/90)})`;
    ctx.fillRect(p.x,p.y,p.size*devicePixelRatio,p.size*devicePixelRatio*2);
    if(p.life<=0||p.y<0)particles[i]=spawn();
  });
  requestAnimationFrame(animate);
}
animate();

// ЗАМЕНИТЕ ссылку ниже на постоянное приглашение вашего Discord-сервера.
const DISCORD_INVITE = 'https://discord.gg/bRzsCmmVxk';
document.getElementById('discordLink').href = DISCORD_INVITE;
