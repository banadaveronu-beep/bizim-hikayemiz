
function startExperience(){
document.getElementById("overlay").style.display="none";
document.getElementById("music").src += "&autoplay=1";
}

function unlock(){
if(document.getElementById("pass").value==="160923"){
document.getElementById("lock").style.display="none";
document.getElementById("content").classList.remove("hidden");
startCounters();
}else{
document.getElementById("err").innerText="Henüz zamanı değil.";
}
}

function startCounters(){
const nikah=new Date("2026-03-28T00:00:00");
const dugun=new Date("2026-04-18T00:00:00");
setInterval(()=>{
update(nikah,"nikah");
update(dugun,"dugun");
},1000);
}

function update(target,id){
const now=new Date();
let diff=target-now;
if(diff<=0){
document.getElementById(id).innerText="Bugün.";
return;
}
const d=Math.floor(diff/86400000);
const h=Math.floor(diff/3600000)%24;
const m=Math.floor(diff/60000)%60;
const s=Math.floor(diff/1000)%60;
document.getElementById(id).innerText=`${d} gün ${h} saat ${m} dk ${s} sn`;
}

// stars
const c=document.getElementById("stars"),ctx=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight}
window.onresize=resize;resize();
let stars=[...Array(120)].map(()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.3,s:Math.random()*.3+.1}));
(function anim(){
ctx.clearRect(0,0,c.width,c.height);
stars.forEach(s=>{
ctx.globalAlpha=Math.random();
ctx.beginPath();
ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
ctx.fillStyle="white";ctx.fill();
s.y+=s.s;if(s.y>c.height)s.y=0;
});
requestAnimationFrame(anim);
})();
