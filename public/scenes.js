function scene(c,n){
  const rect=(col,y,h)=>{c.fillStyle=col;c.fillRect(0,y,800,h)};
  const path=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
  const dot=(px,py,r,col)=>{c.beginPath();c.arc(px,py,r,0,7);c.fillStyle=col;c.fill()};
  if(n===0){rect("#d8f3ff",0,600);rect("#7ccf6b",470,130);
    for(const [tx,h] of [[60,300],[165,220],[650,240],[745,330]]){c.fillStyle="#8a5a3c";c.fillRect(tx-12,480-h*.35,24,h*.35+20);path(`M${tx} ${480-h}l70 ${h*.75}h-140z`,"#2f8f57")}}
  if(n===1){rect("#8fd8f2",0,600);rect("#4fb6e0",200,400);rect("#f4dc9a",500,100);
    for(const sx of[70,110,690,735])path(`M${sx} 560q-35 -60 0 -110t0 -110q45 55 10 110t10 110z`,"#2fae77");
    for(const [px,py,r] of[[120,120,14],[160,80,8],[670,160,18],[700,100,9]])dot(px,py,r,"#e9fbff");
    path("M600 60q40 -30 80 0l30 -20v40l-30 -20q-40 30 -80 0z","#ff9a2e")}
  if(n===2){rect("#cfe8ff",0,600);dot(690,90,45,"#ffd23f");path("M-40 480L170 160L380 480z","#8d86c9");path("M330 480L590 120L850 480z","#736bb5");
    path("M170 160l52 80l-30 -12l-22 25l-25 -25l-28 12z","#fff");path("M590 120l58 80l-33 -12l-25 25l-28 -25l-30 12z","#fff");rect("#a8d98a",470,130)}
  if(n===3){rect("#ffe6b8",0,600);dot(110,110,60,"#ff9a2e");path("M0 430Q200 340 420 450T800 420V600H0z","#f2c06b");path("M0 520Q260 450 500 540T800 500V600H0z","#e5a94f");
    path("M690 470V300q0 -28 26 -28t26 28v170zM690 400h-35q-20 0 -20 -22v-45h22v43h33zM742 370h33v-48h22v50q0 22 -20 22h-35z","#2f8f57")}
  if(n===4){rect("#4b3f99",0,600);for(let i=0;i<60;i++)dot((i*i*73+i*151)%800,(i*i*41+i*67)%520,i%7?3:6,"#fff6c9");
    dot(670,120,55,"#ff7a6b");c.strokeStyle="#ffc857";c.lineWidth=10;c.beginPath();c.ellipse(670,120,92,22,-.3,0,7);c.stroke();
    path("M0 500Q400 420 800 500V600H0z","#b9b2e8");for(const [px,r] of[[120,26],[320,14],[640,32]])dot(px,540,r,"#9991d4")}
  if(n===5){rect("#ffd9ec",0,600);const cloud=(px,py,k)=>{for(const [dx,dy,r] of[[0,0,40],[45,-18,52],[95,0,40],[48,14,44]])dot(px+dx*k,py+dy*k,r*k,"#fff")};
    cloud(40,110,1);cloud(620,90,.9);for(let i=0;i<7;i++)cloud(-30+i*128,545,1.25);
    ["#e8453c","#ff9a2e","#ffd23f","#2fae60","#2b8ae2","#8a4fd8"].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=16;c.beginPath();c.arc(400,480,390-i*16,Math.PI,0);c.stroke()})}
}
