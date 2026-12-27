(function(root){
"use strict";
function makeScene(canvas,onStatus=()=>{}){
 const gl=canvas.getContext("webgl",{alpha:true,antialias:true,preserveDrawingBuffer:false});
 if(!gl){onStatus(false);return {set(){},orbit(){},zoom(){},dispose(){}}}
 const vs="attribute vec3 aPos;attribute vec3 aColor;uniform mat4 uVP;varying vec3 vColor;varying float vDist;void main(){gl_Position=uVP*vec4(aPos,1.0);vColor=aColor;vDist=gl_Position.w;}";
 const fs="precision mediump float;varying vec3 vColor;varying float vDist;void main(){float fog=clamp((vDist-15.0)/65.0,0.0,0.45);gl_FragColor=vec4(mix(vColor,vec3(.08,.12,.20),fog),1.0);}";
 function shader(t,s){let x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
 let pr=gl.createProgram();try{gl.attachShader(pr,shader(gl.VERTEX_SHADER,vs));gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error("link")}catch{onStatus(false);return{set(){},orbit(){},zoom(){},dispose(){}}}
 const pos=gl.getAttribLocation(pr,"aPos"),col=gl.getAttribLocation(pr,"aColor"),vp=gl.getUniformLocation(pr,"uVP"),buf=gl.createBuffer(),moving=gl.createBuffer();
 let mode="C",day=1,accent="#e6bf86",angle=-.78,dist=28,lift=.64,auto=true,focus=[0,1.5,0],count=0,last=0,dead=false,frame=0,drag=null,dim=[0,0];
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const rgb=h=>{h=h.replace("#","");return [parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]};
 let vertices=[];
 function vertex(p,c){vertices.push(...p,...c)}function quad(a,b,c,d,cl){vertex(a,cl);vertex(b,cl);vertex(c,cl);vertex(a,cl);vertex(c,cl);vertex(d,cl)}
 function box(x,y,z,w,h,d,colour,light=1){let c=typeof colour==="string"?rgb(colour):colour,sh=f=>c.map(x=>Math.min(1,x*f*light));let X=x+w,Y=y+h,Z=z+d;
 const a=[x,y,z],b=[X,y,z],c1=[X,y,Z],d1=[x,y,Z],e=[x,Y,z],f=[X,Y,z],g=[X,Y,Z],h1=[x,Y,Z];quad(e,h1,g,f,sh(1.14));quad(a,e,f,b,sh(.79));quad(b,f,g,c1,sh(.61));quad(c1,g,h1,d1,sh(.9));quad(d1,h1,e,a,sh(.70));quad(a,b,c1,d1,sh(.5))}
 function tree(x,z){box(x-.045,0,z-.045,.09,.4,.09,"#795b42");box(x-.24,.32,z-.24,.48,.55,.48,"#49665d");box(x-.16,.78,z-.16,.32,.28,.32,"#739183")}
 function skyscraper(x,z,w,d,h,own,idx){let base=own?"#566976":"#374b62",accentColor=own?accent:idx%4===0?"#e0828a":"#8b9caf";box(x,0,z,w,h,d,base);box(x-.035,h,z-.035,w+.07,.07,d+.07,accentColor);box(x+.18,h+.07,z+.18,w-.36,.16,d-.36,"#172b45");
 let win=own?"#f9dfa0":"#91c8dd";for(let yy=.25;yy<h-.12;yy+=.38){
 for(let i=.16;i<w-.12;i+=.34){let lit=((Math.round(yy*100)+Math.round(i*100)+idx)%5)!==0;box(x+i,yy,z-.014,.19,.21,.018,lit?win:"#20344c",lit?1.1:1);box(x+i,yy,z+d-.004,.19,.21,.018,lit?win:"#20344c",lit?1.1:1)}
 for(let i=.16;i<d-.12;i+=.34){let lit=((Math.round(yy*100)+Math.round(i*100)+idx*3)%6)!==0;box(x-.014,yy,z+i,.018,.21,.19,lit?win:"#263b48",1);box(x+w-.004,yy,z+i,.018,.21,.19,lit?win:"#263b48",1)}}
 if(own){box(x-.04,.02,z-.04,w+.08,.10,d+.08,accentColor,1.2);box(x-.06,h*.66,z-.06,w+.12,.035,d+.12,"#f9d38a",1.4);box(x+w*.42,h+.23,z+d*.42,w*.16,.22,d*.16,"#c7d4e2")}else if(idx%5===0)box(x+w*.45,h+.18,z+d*.45,.045,.5,.045,"#f4ad80")}
 function city(){box(-9.13,-.47,-9.13,18.26,.15,18.26,"#bd9e6c",1.15);box(-9,-.35,-9,18,.35,18,"#263342");box(-8.8,-.03,-8.8,17.6,.035,17.6,"#293c4a");for(let n=-6;n<=6;n+=3){box(n-.43,.005,-8.9,.86,.025,17.8,"#141d2b");box(-8.9,.008,n-.43,17.8,.025,.86,"#141d2b");for(let k=-8.5;k<8.6;k+=.65){box(n-.018,.033,k,.035,.01,.28,"#d9b570");box(k,.035,n-.018,.28,.01,.035,"#d9b570")}}
 box(-9.55,.025,-9.35,19.1,.035,.46,"#576b82");box(-9.55,.06,-9.1,19.1,.02,.045,"#c9b885");let idx=0;for(let z=-7.4;z<7.6;z+=3)for(let x=-7.4;x<7.6;x+=3){idx++;let own=(idx===13||idx===17&&day>2||idx===8&&day>4||idx===22&&day>5);let h=own?1.8+day*.47:1.2+((idx*37)%43)/15+((idx*17)%9)*.32;box(x-.06,0,z-.06,1.96,.09,1.96,"#4c5860");skyscraper(x+.14,z+.14,1.65,1.65,h,own,idx);if(idx%2===0)tree(x+.05,z+1.94);if(idx%3===0)tree(x+1.85,z+.03)}
 }
 function machine(x,z,c){box(x,0,z,1.6,.18,1.4,"#8b9cac");box(x+.18,.18,z+.18,1.24,.88,1.04,c);box(x+.32,.4,z+1.22,.94,.42,.04,"#153d4e");box(x+.44,.51,z+1.265,.66,.21,.025,"#7be6e1",1.2);box(x+.28,1.06,z+.30,.90,.12,.8,"#92a8b7");box(x+1.25,1.18,z+.3,.10,.30,.1,"#efb35c",1.1)}
 function factory(){box(-8,-.3,-5,16,.3,10,"#465965");box(-7.8,.015,-4.8,15.6,.04,9.6,"#354b57");for(let x=-7.5;x<7.5;x+=1.2){box(x,.062,-4.7,.025,.012,9.4,"#6b7e83");}for(let z=-4.5;z<4.7;z+=1.2)box(-7.7,.064,z,15.4,.012,.024,"#6b7e83");
 box(-7.8,0,-4.8,15.6,1.7,.11,"#344e60");box(-7.8,0,-4.8,.10,1.7,9.6,"#344e60");for(let x=-7;x<=7;x+=1.9){box(x,.65,-4.72,1.2,.75,.045,"#6dabbf",1.25)}
 for(let i=0;i<4;i++){let x=-6+i*3.2;machine(x,-2.6,i%2?"#bd8057":"#449f9d");machine(x,1.8,i%2?"#449f9d":"#bd8057");box(x+.55,1.25,-1.05,.18,.76,.18,"#e9ad55");box(x+.55,1.93,-1.05,.72,.16,.18,"#dcb158");box(x+1.07,1.56,-1.05,.2,.38,.20,"#f3ba63")}
 box(-6.8,.12,-.64,13.6,.18,1.22,"#18263a");box(-6.8,.30,-.64,13.6,.07,1.22,"#a3b6c7");for(let x=-6.75;x<6.7;x+=.25)box(x,.376,-.64,.035,.014,1.22,"#243545");box(-6.8,.4,-.67,13.6,.04,.065,"#61cbb9",1.2);box(-6.8,.4,.57,13.6,.04,.065,"#61cbb9",1.2);
 for(let i=0;i<Math.min(8,day+1);i++){let x=-6.7+i%4*.8,z=3.5+Math.floor(i/4)*.55;box(x,.1,z,.61,.54,.48,"#cda974");box(x+.11,.65,z+.07,.38,.34,.33,"#b88a58")}}
 function rebuild(){vertices=[];mode==="C"?city():factory();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);count=vertices.length/6}
 const normalize=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)},sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function look(eye,ctr){let z=normalize(sub(eye,ctr)),x=normalize(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]}
 function perspective(fov,a,n,f){let t=1/Math.tan(fov/2);return [t/a,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]}
 function mul(a,b){let c=new Array(16).fill(0);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let i=0;i<4;i++)c[col*4+row]+=a[i*4+row]*b[col*4+i];return c}
 function bind(b){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(col,3,gl.FLOAT,false,24,12)}
 function draw(ts){if(dead)return;frame=requestAnimationFrame(draw);if(document.hidden||ts-last<33)return;last=ts;const rect=canvas.getBoundingClientRect();if(rect.width<5||rect.height<5||rect.bottom<0||rect.top>(root.innerHeight||1e6))return;let pixel=Math.min(devicePixelRatio,1.5),w=Math.round(rect.width*pixel),h=Math.round(rect.height*pixel);if(w!==dim[0]||h!==dim[1]){canvas.width=w;canvas.height=h;dim=[w,h];gl.viewport(0,0,w,h)}gl.enable(gl.DEPTH_TEST);gl.clearColor(.025,.045,.082,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pr);gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(col);if(auto&&!drag&&!reduced)angle+=.0027;let eye=[Math.cos(angle)*dist,dist*lift,Math.sin(angle)*dist];gl.uniformMatrix4fv(vp,false,new Float32Array(mul(perspective(.77,w/h,.1,110),look(eye,focus))));bind(buf);gl.drawArrays(gl.TRIANGLES,0,count);
 vertices=[];let t=reduced?0:ts*.00105;if(mode==="I"){for(let i=0;i<6;i++){let x=-6.55+(t+i*2.2)%12.9;box(x,.40,-.43,.48,.29,.55,i%2?"#dbb779":"#a8d6da")}let fork=-6+(t*.55)%12;box(fork,.07,3.1,.65,.36,.45,"#eeb45e");box(fork+.10,.43,3.15,.27,.34,.32,"#526f88");box(fork+.63,.09,3.13,.39,.06,.31,"#9eb6c6")}else{for(let i=0;i<13;i++){let reverse=i%2===0,along=-8.4+(t*(.9+i*.055)+i*2.37)%16.8,z=reverse?along:-6+(i%5)*3,x=reverse?-6+(i%5)*3:along;let w=reverse?.27:.51,d=reverse?.54:.27;box(x+.07,.045,z-.15,w,.14,d,i%3===0?"#eaa770":i%3===1?"#a6dbf7":"#dca4d1");box(x+.09,.18,z-.13,w*.7,.08,d*.7,"#8dccdf");box(x+.07+w*.76,.11,z-.145,w*.21,.06,d*.21,"#fce5ab",1.5)}
 let trainX=-9.1+(t*.95)%16.6;for(let j=0;j<3;j++){let x=trainX+j*.61;box(x,.065,-9.28,.56,.24,.34,j===0?"#e5c681":"#a2c9df");box(x+.12,.18,-9.31,.30,.08,.035,"#5dd6e9",1.3)}
 for(let i=0;i<3;i++){let x=-9+((t*.5+i*5)%18),z=-7+2*i,y=6.4+i*.7;box(x,y,z,.45,.08,.17,"#deefff",1.3);box(x+.17,y-.05,z-.13,.06,.05,.43,"#72b9d2",1.2)}}
 gl.bindBuffer(gl.ARRAY_BUFFER,moving);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.DYNAMIC_DRAW);bind(moving);gl.drawArrays(gl.TRIANGLES,0,vertices.length/6)}
 const start=e=>{auto=false;drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId)},move=e=>{if(!drag)return;angle+=(e.clientX-drag.x)*.009;lift=Math.max(.34,Math.min(.92,lift+(drag.y-e.clientY)*.003));drag.x=e.clientX;drag.y=e.clientY},end=()=>drag=null;
 canvas.addEventListener("pointerdown",start);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);canvas.addEventListener("wheel",e=>{if(e.ctrlKey)return;e.preventDefault();dist=Math.max(16,Math.min(48,dist+e.deltaY*.018))},{passive:false});
 rebuild();onStatus(true);frame=requestAnimationFrame(draw);
 return {set(m,d,c){const changed=m!==mode||d!==day||c!==accent;mode=m;day=d;accent=c||"#e6bf86";if(changed)rebuild()},orbit(){auto=false;angle+=Math.PI/4},toggleAuto(){auto=!auto;return auto},zoom(n){dist=Math.max(16,Math.min(48,dist+n))},dispose(){dead=true;cancelAnimationFrame(frame);gl.deleteBuffer(buf);gl.deleteBuffer(moving);gl.deleteProgram(pr);gl.getExtension("WEBGL_lose_context")?.loseContext()}};
}
root.BKScene=makeScene;
})(typeof globalThis!=="undefined"?globalThis:window);
