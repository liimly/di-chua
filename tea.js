/* Tea session and articulated prop motion. No account data or wall-clock catch-up. */
(function(root){
 'use strict';
 const point={x:405,y:1030},PREPARE=12000;
 const conversations=[['Bạn Sen','Mình thích ngắm sân sau cơn mưa. Còn bạn, hôm nay có điều gì nhỏ khiến bạn mỉm cười?'],['Bạn Trúc','Bạn có thể nghỉ ở đây mà không cần làm thêm điều gì. Chén trà cứ để nguội một chút nhé.'],['Bạn An','Lá rồi sẽ rơi, sân rồi sẽ lại sạch. Mình cứ làm từng việc nhỏ thôi.']];
 function create(seconds){return {seconds:[0,60,120,180].includes(seconds)?seconds:60,stage:'walk',elapsed:0,rest:0,paused:false,finished:false,chat:0};}
 function step(s,ms,arrived=false){if(!s||s.paused||s.finished)return false;const dt=Math.max(0,Math.min(250,Number(ms)||0));if(s.stage==='walk'){if(arrived){s.stage='prepare';s.elapsed=0;}return false;}if(s.stage==='prepare'){s.elapsed=Math.min(PREPARE,s.elapsed+dt);if(s.elapsed>=PREPARE)s.stage='rest';return false;}s.rest+=dt;if(s.seconds&&s.rest>=s.seconds*1000){s.rest=s.seconds*1000;s.finished=true;return true;}return false;}
 function pose(s){const t=s.stage==='prepare'?Math.min(1,s.elapsed/PREPARE):1,keys=[[0,1.10,.28,1.05,-.35,-.28,1.05,-.35,0],[.18,.82,.28,1.08,-.55,-.28,1.00,-.42,0],[.30,.82,.28,1.32,-.64,-.28,1.00,-.42,.65],[.45,.82,.28,1.32,-.64,-.28,1.00,-.42,.65],[.54,.82,.28,1.10,-.55,-.06,1.08,-.65,0],[.72,.82,.28,1.04,-.34,-.06,1.58,-.32,0],[.85,.82,.28,1.04,-.34,-.06,1.58,-.32,0],[1,.82,.28,1.02,-.34,-.06,1.08,-.55,0]];
 let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const a=keys[i-1],b=keys[i],v=(t-a[0])/(b[0]-a[0]),u=v*v*(3-2*v),o={};['hipY','rx','ry','rz','lx','ly','lz','tilt'].forEach((k,j)=>o[k]=a[j+1]+(b[j+1]-a[j+1])*u);
 o.kettle=t>=.18&&t<.54;o.pouring=t>=.30&&t<.45;o.cup=t>=.54;o.stage=s.paused?'Khoảng nghỉ đang tạm dừng':s.stage==='walk'?'Đi tới góc trà':t<.18?'Ngồi xuống ghế':t<.30?'Cầm ấm trà':t<.45?'Rót trà vào chén':t<.54?'Đặt ấm xuống':t<.72?'Nâng chén trà':t<.85?'Nhấp một ngụm trà':'Ngồi ngắm sân';return o;}
 root.TempleTea={point,PREPARE,conversations,create,step,pose};if(typeof module!=='undefined')module.exports=root.TempleTea;
})(typeof window!=='undefined'?window:globalThis);
