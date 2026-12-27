// Части существ и звуки из проекта Creativity Quest
const CATS=["body","eyes","mouth","top","arms","legs","tail"],COUNT=[4,4,6,4,4,4,4];
const AUTO=[0,1,3,4,5];
const empty=()=>({place:-1,body:-1,eyes:-1,mouths:[-2,-2,-2,-2,-2],top:-1,arms:-1,legs:-1,tail:-1,color:"#8a4fd8"});
let parts=empty(),mode="build",cat="body";

/* body anchors: top y, bottom y, half width */
const BODY=[[170,430,130],[140,450,105],[200,420,160],[160,440,135]];

function creature(c,p,m=0,marks=true){
  const D="#231d52",[t,b,w]=BODY[Math.max(p.body,0)],col=p.color;
  const path=(d,fill,stroke,lw)=>{const q=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(q)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||7;c.stroke(q)}};
  const dot=(cx,cy,r,fill,stroke)=>{c.beginPath();c.arc(cx,cy,r,0,7);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=6;c.stroke()}};
  const both=fn=>{for(const m of[1,-1]){c.save();c.translate(400,0);c.scale(m,1);fn();c.restore()}};
  c.save();c.lineCap=c.lineJoin="round";
  const tx=400+w-25,ty=b-70;
  if(p.tail===0)path(`M${tx} ${ty}q120 20 110 -90q-5 -50 35 -60`,null,col,26);
  if(p.tail===1){path(`M${tx} ${ty}q90 30 120 -40`,null,col,24);path(`M${tx+120} ${ty-40}q-20 -90 55 -110q45 75 -55 110z`,"#ffc857",D)}
  if(p.tail===2){path(`M${tx} ${ty-30}L${tx+130} ${ty-90}L${tx+105} ${ty}L${tx+140} ${ty+60}L${tx} ${ty+30}z`,"#3fd0c4",D)}
  if(p.tail===3){for(let i=0;i<4;i++)dot(tx+35+i*38,ty+15-i*i*9,30-i*5,col,D)}
  both(()=>{const e=w-20;
    if(p.arms===0){path(`M${e} 300q80 10 90 90`,null,col,28);dot(e+90,395,22,col,D)}
    if(p.arms===1)path(`M${e} 290q60 -170 190 -140q-10 50 -55 60q35 20 20 55q-40 -5 -60 15q10 30 -20 55q-30 -35 -75 -15z`,"#bfeee9",D);
    if(p.arms===2){for(const a of[-1,0,1])path(`M${e} 310q70 ${a*55} 120 ${a*80+20}`,null,col,18)}
    if(p.arms===3){path(`M${e} 285C${e+90} 140 ${e+200} 190 ${e+110} 290C${e+200} 330 ${e+100} 440 ${e} 325z`,"#f072b6",D);dot(e+100,240,16,"#ffd23f")}
  });
  both(()=>{const h=b-25;
    if(p.legs===0){path(`M55 ${h}v90`,null,col,34);path(`M45 ${h+92}h45`,null,D,22)}
    if(p.legs===1){path(`M50 ${h}l40 45l-35 55`,null,col,16);path(`M55 ${h+100}l-25 20m25 -20l8 26m-8 -26l35 12`,null,"#ff9a2e",10)}
    if(p.legs===2){for(const i of[0,1,2])path(`M${25+i*35} ${h-5}q${40+i*12} 40 ${10+i*22} 80t${20+i*10} 45`,null,col,20)}
    if(p.legs===3){dot(75,h+75,42,D);dot(75,h+75,15,"#ffc857")}
  });
  if(p.body>=0){
    const d=[`M270 300a130 130 0 1 0 260 0a130 130 0 1 0 -260 0z`,
      `M400 140C480 140 505 260 505 345C505 415 460 450 400 450S295 415 295 345C295 260 320 140 400 140z`,
      `M300 420C230 420 220 320 290 305C270 220 370 180 420 225C480 180 565 240 525 300C590 330 570 420 490 420z`,
      `M300 160H500Q535 160 535 195V405Q535 440 500 440H300Q265 440 265 405V195Q265 160 300 160z`][p.body];
    path(d,col,D);
  }
  if(p.top===0)both(()=>path(`M35 ${t+25}Q60 ${t-60} 120 ${t-80}Q100 ${t-20} 95 ${t+45}z`,"#ffc857",D));
  if(p.top===1)both(()=>{path(`M40 ${t+25}L105 ${t-75}L135 ${t+65}z`,col,D);path(`M72 ${t+15}L103 ${t-35}L115 ${t+40}z`,"#f072b6")});
  if(p.top===2)both(()=>{path(`M30 ${t+15}Q30 ${t-60} 95 ${t-85}`,null,D,8);dot(95,t-85,20,"#ff7a6b",D)});
  if(p.top===3)path(`M335 ${t+18}L320 ${t-70}L368 ${t-30}L400 ${t-95}L432 ${t-30}L480 ${t-70}L465 ${t+18}z`,"#ffd23f",D);
  const eye=(cx,cy,r)=>{dot(cx,cy,r,"#fff",D);dot(cx,cy+r*.15,r*.45,D);dot(cx+r*.2,cy-r*.05,r*.14,"#fff")};
  const EYES=[[[355,265,30],[445,265,30]],[[400,262,52]],[[335,275,24],[400,245,30],[465,275,24]],[[353,265,28],[447,265,28]]];
  if(p.eyes>=0)for(const [cx,cy,r] of EYES[p.eyes]){
    if(marks&&m===2){dot(cx,cy,r,"#fff",D);path(`M${cx-r*.7} ${cy}q${r*.7} ${r*.6} ${r*1.4} 0`,null,D,8)}
    else if(p.eyes===3)path(`M${cx-28} ${cy}q28 -35 56 0`,null,D,11);
    else if(marks&&m===4){dot(cx,cy,r*1.1,"#fff",D);dot(cx,cy,r*.22,D)}
    else eye(cx,cy,r)}
  if(marks&&(p.body>=0||p.eyes>=0)){
    if(m===0)both(()=>dot(82,318,17,"rgba(255,122,107,.75)"));
    if(m===1)both(()=>path("M82 190L18 224",null,D,13));
    if(m===2)for(const [sx,sy,k] of [[590,190,1],[640,130,.7],[215,170,.8]])path(`M${sx} ${sy-30*k}l${8*k} ${22*k}l${22*k} ${8*k}l${-22*k} ${8*k}l${-8*k} ${22*k}l${-8*k} ${-22*k}l${-22*k} ${-8*k}l${22*k} ${-8*k}z`,"#ffc857",D);
    if(m===3){both(()=>path("M82 224L22 195",null,D,11));path("M338 295q-30 45 0 62q30 -17 0 -62z","#7fc8ff",D)}
    if(m===4){both(()=>path("M82 206Q52 178 20 198",null,D,10));path("M530 190q-28 42 0 58q28 -16 0 -58z","#7fc8ff",D)}
  }
  const mouth=p.mouths[m]===-2?(p.body>=0?AUTO[m]:-1):p.mouths[m];
  if(mouth===4)path("M345 375q55 -55 110 0",null,D,11);
  if(mouth===5)path("M335 360q16 -24 33 0t32 0t32 0t33 0",null,D,10);
  if(mouth===0)path("M345 335q55 55 110 0",null,D,11);
  if(mouth===1){path("M340 330h120q-10 75 -60 75t-60 -75z",D);path("M358 330l14 25l14 -25zm56 0l14 25l14 -25z","#fff")}
  if(mouth===2)path("M365 335L400 395L435 335z","#ff9a2e",D);
  if(mouth===3){dot(400,360,28,D);dot(400,372,13,"#ff7a6b")}
  c.restore();
}

const MOODS=[[1.3,.22,.25],[.65,.2,.4],[1,.55,.18],[.75,.62,.18],[1.6,.13,.22]];

function note(ac,i,m,at){
  const [pitch,,vol]=MOODS[m];
  const osc=(type,f,d)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f*pitch,at);o.start(at);o.stop(at+d);return o};
  const out=(o,d,v)=>{const g=ac.createGain();g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(v,at+.02);g.gain.exponentialRampToValueAtTime(.001,at+d);o.connect(g);g.connect(ac.destination);return g};
  const glide=(o,f,d)=>o.frequency.exponentialRampToValueAtTime(f*pitch,at+d);
  if(i===0){const o=osc("sine",900,.18);glide(o,1800,.15);out(o,.18,vol)}
  if(i===1){const o=osc("sine",180,.4);glide(o,45,.35);out(o,.4,vol*2)}
  if(i===2){for(const [f,v] of [[880,1],[1320,.5],[2200,.25]])out(osc("triangle",f,.7),.7,vol*v)}
  if(i===3||i===5){const d=.45,o=osc(i===3?"triangle":"sawtooth",i===3?140:90,d),g=out(o,d,i===3?vol*1.6:vol*.8),l=osc("square",i===3?24:45,d),a=ac.createGain();a.gain.value=vol*.4;l.connect(a);a.connect(g.gain);if(i===5)glide(o,60,d)}
  if(i===4){const o=osc("sine",300,.14);glide(o,900,.12);out(o,.14,vol*1.4)}
}
