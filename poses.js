/* Shared by gameplay, the motion viewer and contact/continuity tests. Units: metres. */
(function(root){
  'use strict';
  const DURATION=7800;
  const frames=[
    [0,1.10,0,0,1,0,0], [.12,1.10,0,0,1,0,0],
    [.32,.67,.22,0,1,0,1], [.46,.67,.22,1.24,0,1,1],
    [.55,.67,.22,1.80,0,1,1], [.66,.67,.22,1.80,0,1,1],
    [.82,.67,.22,0,1,0,1], [.95,1.10,0,0,1,0,0], [1,1.10,0,0,1,0,0]
  ];
  const smooth=t=>t*t*(3-2*t);
  function sample(phase){
    const t=Math.max(0,Math.min(1,phase));let i=1;while(i<frames.length-1&&frames[i][0]<t)i++;
    const a=frames[i-1],b=frames[i],u=smooth((t-a[0])/(b[0]-a[0]));
    const out={};['hipY','hipZ','lean','clasp','reach','kneel'].forEach((key,j)=>out[key]=a[j+1]+(b[j+1]-a[j+1])*u);
    out.stage=t<.12?'Chắp tay':t<.32?'Quỳ xuống':t<.55?'Đặt tay, cúi người':t<.66?'Phủ phục':t<.82?'Nâng người':t<.95?'Đứng dậy':'Chắp tay, hoàn tất';
    return out;
  }
  function solveJoint(a,b,length,pole){
    const delta=b.map((v,i)=>v-a[i]),raw=Math.hypot(...delta),d=delta.map(v=>v/(raw||1));
    const dot=pole.reduce((s,v,i)=>s+v*d[i],0),normal=pole.map((v,i)=>v-dot*d[i]),n=Math.hypot(...normal)||1;
    const h=Math.sqrt(Math.max(0,length*length-Math.min(raw,length*2)**2/4));
    return a.map((v,i)=>v+delta[i]*.5+normal[i]/n*h);
  }
  const RITE_DURATION={incense:6200,flowers:6400,bell:4000};
  function offering(kind,phase){
    const t=Math.max(0,Math.min(1,phase)),flowers=kind==='flowers';
    // time, approach distance, hand height, hand reach, torso flexion
    const keys=flowers?[[0,0,1.48,-.38,0],[.18,.64,1.48,-.38,0],[.36,.64,1.78,-.44,.04],[.54,.64,1.62,-.85,.12],[.68,.64,1.33,-.85,.15],[.78,.64,1.33,-.85,.15],[.90,.64,1.40,-.35,0],[1,0,1.40,-.35,0]]:
      [[0,0,1.48,-.36,0],[.16,.72,1.48,-.36,0],[.34,.72,1.91,-.42,.04],[.50,.72,1.58,-.663,.12],[.68,.72,1.03,-.663,.16],[.78,.72,1.03,-.663,.16],[.9,.72,1.40,-.34,0],[1,0,1.40,-.34,0]];
    let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const a=keys[i-1],b=keys[i],u=smooth((t-a[0])/(b[0]-a[0]));const out={};['move','handY','handZ','lean'].forEach((k,j)=>out[k]=a[j+1]+(b[j+1]-a[j+1])*u);
    out.held=t<.71;out.placed=t>=.71;out.stage=t<.18?'Bước tới vị trí dâng lễ':t<.36?(flowers?'Nâng bó hoa':'Nâng hương, cúi chào'):t<.54?'Đưa tay về phía trước':t<.71?(flowers?'Đặt hoa vào bình':'Cắm hương vào lư'):t<.80?'Buông tay nhẹ nhàng':'Chắp tay, trở về';return out;
  }
  const BELL_TIMING={impact:1450,complete:2800,duration:4000};
  function bell(elapsed){
    const t=Math.max(0,Math.min(4000,elapsed));
    // milliseconds, approach, mallet head height/depth, torso flexion
    const keys=[[0,0,1.62,-.56,0],[650,.22,1.62,-.56,0],[1150,.22,1.82,-.22,-.06],[1450,.22,1.65,-.72,.13],[1580,.22,1.65,-.72,.13],[2050,.22,1.68,-.48,0],[2350,.22,1.62,-.56,0],[2800,0,1.62,-.56,0],[4000,0,1.62,-.56,0]];
    let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const a=keys[i-1],b=keys[i],u=smooth((t-a[0])/(b[0]-a[0]));const o={};['move','headY','headZ','lean'].forEach((k,j)=>o[k]=a[j+1]+(b[j+1]-a[j+1])*u);o.stage=t<650?'Bước tới chuông':t<1150?'Nâng dùi, lấy đà':t<1580?'Đánh chuông':t<2350?'Thu dùi nhẹ nhàng':t<2800?'Lùi về vị trí đứng':'Lắng nghe tiếng ngân';return o;
  }
  const LANTERN_DURATION=6400;
  function lantern(phase=0,carrying=false){
    const t=carrying?0:Math.max(0,Math.min(1,phase)),keys=[[0,1.72,-.45,1.10,0],[.20,1.90,-.45,1.10,0],[.46,2.51,-.40,1.20,.08],[.68,2.51,-.40,1.20,.08],[.90,1.46,-.24,1.10,0],[1,1.38,-.10,1.10,0]];
    let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const a=keys[i-1],b=keys[i],u=smooth((t-a[0])/(b[0]-a[0]));const out={};['gripY','gripZ','hipY','heel'].forEach((k,j)=>out[k]=a[j+1]+(b[j+1]-a[j+1])*u);
    out.held=carrying||t<.68;out.attached=!carrying&&t>=.68;out.stage=carrying?'Cầm đèn, đi tới giàn':t<.2?'Giữ đèn trước người':t<.46?'Nâng đèn bằng hai tay':t<.68?'Móc quai đèn vào dây':t<.9?'Buông tay nhẹ nhàng':'Hạ tay, ngắm lời chúc';return out;
  }
  root.TemplePoses={LANTERN_DURATION,lantern,DURATION,RITE_DURATION,sample,offering,bell,BELL_TIMING,solveJoint};
  if(typeof module!=='undefined')module.exports=root.TemplePoses;
})(typeof window!=='undefined'?window:globalThis);
