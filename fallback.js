(function(root){
"use strict";
// CPU canvas renders projected 3D polygons even when WebGL is disabled.
function fallback(canvas){
 const ctx=canvas.getContext("2d");if(!ctx)return null;
 let mode="C",day=1,accent="#f7cf8e",angle=-.78,zoom=1,auto=true,dead=false,frame,last=0,drag=null;
 const reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),shade=(c,f)=>{
  let h=c.replace("#","");return "#"+[0,2,4].map(i=>Math.round(clamp(parseInt(h.slice(i,i+2),16)*f,0,255)).toString(16).padStart(2,"0")).join("");
 };
 let w=0,h=0,cx=0,cy=0,scale=0,cs=0,sn=0,faces=[];
 function project(x,y,z){let u=x*cs-z*sn,v=x*sn+z*cs;return [cx+u*scale,cy+(v*.47-y*.89)*scale,v+y*.26]}
 function face(points,color,stroke=null,glow=false){const p=points.map(a=>project(...a));faces.push({p,color,stroke,glow,depth:p.reduce((a,v)=>a+v[2],0)/p.length})}
 function flat(x,z,W,D,y,c){face([[x,y,z],[x+W,y,z],[x+W,y,z+D],[x,y,z+D]],c);if(y<=.03)faces[faces.length-1].depth=-1000+y*100}
 function box(x,y,z,W,H,D,c,windows=false,own=false){
  const X=x+W,Y=y+H,Z=z+D;
  face([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],shade(c,1.22),own?"#ffdb99":null);
  face([[x,y,z],[x,Y,z],[X,Y,z],[X,y,z]],shade(c,.7));face([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],shade(c,.85));
  face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],shade(c,.94));face([[x,y,z],[x,y,Z],[x,Y,Z],[x,Y,z]],shade(c,.61));
  if(windows){
    let win=own?"#ffdc8e":"#63c9e6";
    // Only the camera-facing facade has visible windows.
    for(let yy=y+.25;yy<Y-.14;yy+=.43){
     for(let xx=x+.16;xx<X-.11;xx+=.34){let zf=sn<0?Z+.006:z-.006;let wc=Math.round((yy+xx)*7)%5?win:"#202c45";face([[xx,yy,zf],[xx+.17,yy,zf],[xx+.17,yy+.17,zf],[xx,yy+.17,zf]],wc)}
     for(let zz=z+.16;zz<Z-.11;zz+=.34){let xf=cs>0?X+.006:x-.006;face([[xf,yy,zz],[xf,yy+.17,zz],[xf,yy+.17,zz+.18],[xf,yy,zz+.18]],win)}
    }
  }
 }
 function city(t){
  flat(-9,-9,18,18,-.03,"#172d43");
  for(let n=-6;n<=6;n+=3){flat(n-.45,-9,.9,18,0,"#101b2e");flat(-9,n-.45,18,.9,.004,"#101b2e");for(let k=-8.5;k<8.6;k+=.8){flat(n-.02,k,.04,.33,.01,"#807862");flat(k,n-.02,.33,.04,.012,"#807862")}}
  let k=0;for(let x=-7.45;x<7.8;x+=3)for(let z=-7.45;z<7.8;z+=3){k++;let own=k===13||k===17&&day>=3||k===8&&day>=5||k===22&&day>=6;let ht=own?2.3+day*.5:1.2+(k*17%10)*.32;
   flat(x-.1,z-.1,2.1,2.1,.025,"#546977");box(x+.06,.03,z+.06,1.8,.12,1.8,own?accent:"#3b5369");
   let tone=own?"#626c88":k%3===0?"#405d79":k%3===1?"#355069":"#4b5971";box(x+.18,.15,z+.18,1.55,ht,1.55,tone,true,own);
   box(x+.13,ht+.15,z+.13,1.65,.065,1.65,own?accent:k%4?"#508db1":"#f4789e");
   if(own){box(x+.75,ht+.24,z+.75,.38,.42,.38,"#d3deef");box(x+.89,ht+.65,z+.89,.1,.30,.1,"#ffdfa1")}
  }
  flat(-9.55,-9.35,19.1,.46,.025,"#536275");flat(-9.55,-9.10,19.1,.045,.028,"#c9b885");
  let trainX=-9.1+(t*.95)%16.6;for(let j=0;j<3;j++){let x=trainX+j*.61;box(x,.055,-9.28,.56,.24,.34,j===0?"#e5c681":"#a2c9df");box(x+.12,.18,-9.31,.30,.08,.035,"#5dd6e9")}
  for(let i=0;i<12;i++){let dir=i%2,x=dir?-8.65+(t*(1.2+i*.035)+i*1.6)%17.3:-6+3*(i%5),z=dir?-6+3*(i%5):-8.65+(t*(1.0+i*.04)+i*2.1)%17.3;
   box(x,.025,z,dir?.52:.28,.14,dir?.28:.52,i%3===0?"#ffcc7d":i%3===1?"#75ccf0":"#e997ca");box(x+.08,.16,z+.05,dir?.26:.14,.075,dir?.16:.28,"#d7f5ff");
  }
 }
 function factory(t){
  flat(-8.2,-5.3,16.4,10.6,0,"#33465a");
  for(let n=-8;n<8;n+=.8)flat(n,-5,.025,10,.01,"#577287");for(let n=-5;n<5;n+=.8)flat(-8,n,16,.025,.012,"#577287");
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){let x=-6.6+i*3.8,z=j?2:-3.1;box(x,.05,z,1.9,.23,1.6,"#8dabc4");box(x+.13,.28,z+.13,1.64,.94,1.35,i%2?"#8b6951":"#35798a");box(x+.42,.55,z+1.43,1.02,.30,.065,"#77d8e8");box(x+1.4,1.22,z+.40,.2,.35,.20,(i+j+Math.floor(t))%3?"#7cd9a9":"#ffcf78");
   // Robot arms swing visibly along the line.
   if(!j){let a=Math.sin(t*1.8+i)*.36;box(x+.55,1.20,z+.62,.26,.76,.26,"#f0b867");box(x+.62,1.87,z+.69,.92+a,.20,.20,"#f8cd8e");box(x+1.42+a,1.43,z+.69,.19,.44,.19,"#d5a257")}
  }
  box(-7.1,.10,-.55,14.2,.26,1.1,"#708499");
  for(let x=-7;x<7;x+=.32)flat(x,-.5,.055,1,.373,"#27384f");
  for(let i=0;i<8;i++){let x=-6.85+(t*1.6+i*1.8)%13.7;box(x,.38,-.37,.49,.32,.66,i%2?"#eed6a5":"#93d9d6")}
  for(let i=0;i<Math.min(10,day+3);i++)box(-7.3+i%5*.7,.02,4.05+Math.floor(i/5)*.57,.56,.50,.52,"#c79d68");
 }
 function draw(ts){if(dead)return;frame=requestAnimationFrame(draw);if(document.hidden||ts-last<32)return;last=ts;
 const r=canvas.getBoundingClientRect();if(r.width<6||r.height<6||r.bottom<0||r.top>(root.innerHeight||1e6))return;const dpr=Math.min(2,root.devicePixelRatio||1);
 const W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
 w=W;h=H;let dt=reduced?0:ts*.001;if(auto&&!drag&&!reduced)angle+=.0025;
 cs=Math.cos(angle);sn=Math.sin(angle);cx=w*.50;cy=h*.58;scale=Math.min(w/24,h/16)*zoom;
 const gradient=ctx.createRadialGradient(cx,h*.35,0,cx,h*.45,w*.65);gradient.addColorStop(0,"#293e67");gradient.addColorStop(1,"#080e20");ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
 faces=[];if(mode==="I")factory(dt);else city(dt);
 faces.sort((a,b)=>a.depth-b.depth);for(const f of faces){ctx.beginPath();ctx.moveTo(f.p[0][0],f.p[0][1]);for(let i=1;i<f.p.length;i++)ctx.lineTo(f.p[i][0],f.p[i][1]);ctx.closePath();ctx.fillStyle=f.color;ctx.fill();if(f.stroke){ctx.strokeStyle=f.stroke;ctx.lineWidth=dpr*.65;ctx.stroke()}}
 }
 canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX};auto=false;canvas.setPointerCapture?.(e.pointerId)});canvas.addEventListener("pointermove",e=>{if(drag){angle+=(e.clientX-drag.x)*.009;drag.x=e.clientX}});canvas.addEventListener("pointerup",()=>drag=null);canvas.addEventListener("pointercancel",()=>drag=null);
 frame=requestAnimationFrame(draw);return {set(m,d,c){mode=m;day=d;accent=c||accent},orbit(){angle+=Math.PI/4;auto=false},zoom(n){zoom=clamp(zoom-n*.05,.65,1.9)},toggleAuto(){auto=!auto;return auto},dispose(){dead=true;cancelAnimationFrame(frame)}};
}
root.BKFallbackScene=fallback;
})(typeof globalThis!=="undefined"?globalThis:window);
