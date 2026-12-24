// Spesifikasi paparan siri M (pelan, tampak, keratan). node spec_m.js > m/spec.json
const S100=28.3465, S75=37.795, S50=56.693;
const P=(paksi,di,nilai,arah)=>({paksi,di,nilai,arah});
// julat model [u0,u1] pada paksi halaman → pt
const pt=(a,u)=>a.di+(u-a.nilai)*a.S/a.arah;
function V(nama,hlm,S,px,py,ju,jv,ppm,o){ px.S=py.S=S; const xs=[pt(px,ju[0]),pt(px,ju[1])].sort((a,b)=>a-b), ys=[pt(py,jv[0]),pt(py,jv[1])].sort((a,b)=>a-b);
  return Object.assign({nama,hlm,S,ppm,klip:[xs[0],ys[0],xs[1],ys[1]].map(v=>+v.toFixed(2)),px,py},o||{}); }
const PELAN={roof:false,ceil:false,light:false,furn:false,lot:false}, POT=[{paksi:'z',v:1.7,arah:-1}];
const out=[
 V('m1001',2,S100,P('x',303.96,0,1),P('y',495.08,0,-1),[-9.5,24],[-13,13.5],70,{lapis:{roof:true},td:.03}),
 V('m1002',3,S100,P('x',303.96,0,1),P('y',495.08,0,-1),[-2,18.5],[-2.2,10.1],150,{lapis:PELAN,potong:POT}),
 V('m1003',4,S100,P('x',127.28,0,1),P('y',159.84,0,1),[-1,17.5],[-1,9],130,{lapis:PELAN,potong:POT}),            /* diputar: x ikut yp, y ikut xp */
 V('m1004p',5,S100,P('x',123.32,0,1),P('y',677.28,0,1),[-2,18.5],[-2.2,10.1],150,{lapis:Object.assign({},PELAN,{furn:true}),potong:POT}),
 V('m1007',14,S100,P('x',303.96,0,1),P('y',495.08,0,-1),[-9.5,24],[-13,13.5],70,{lapis:{roof:false,ceil:false,light:false,furn:false},potong:POT,td:.03}),
 V('m1008',15,S75,P('x',305.52,0,1),P('y',562.76,0,-1),[-7,22.5],[-7,13],90,{lapis:{roof:false,ceil:false,light:false,furn:false},potong:POT,td:.02}),
 V('e1',6,S100,P('y',682.68,0,1),P('z',302.12,0,-1),[-2,10],[-.6,7.2],150,{lapis:{lot:false,furn:false},potong:[{paksi:'x',v:18.6,arah:-1}]}),
 V('e2',6,S100,P('x',269.76,0,1),P('z',611.00,0,-1),[-2,18.5],[-.6,7.2],150,{lapis:{lot:false,furn:false},potong:[{paksi:'y',v:-2.3,arah:1}]}),
 V('e3',7,S100,P('y',636.60,7.8,-1),P('z',302.12,0,-1),[10,-2],[-.6,7.2],150,{lapis:{lot:false,furn:false},potong:[{paksi:'x',v:-2.3,arah:1}]}),
 V('e4',7,S100,P('x',857.76,0,-1),P('z',611.00,0,-1),[18.5,-2],[-.6,7.2],150,{lapis:{lot:false,furn:false},potong:[{paksi:'y',v:10.2,arah:-1}]}),
 V('sAA',8,S50,P('x',120.48,0,1),P('z',559.40,0,-1),[-2,18.5],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'y',v:4.826,arah:1}]}),
 V('sBB',9,S50,P('x',188.52,15,-1),P('z',559.40,0,-1),[18.5,-2],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'y',v:1.490,arah:-1}]}),
 V('s11',10,S50,P('y',417.96,7.8,-1),P('z',559.40,0,-1),[10.2,-2.4],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'x',v:.754,arah:1}]}),
 V('s12',11,S50,P('y',417.96,7.8,-1),P('z',559.40,0,-1),[10.2,-2.4],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'x',v:3.514,arah:1}]}),
 V('s13',12,S50,P('y',417.96,7.8,-1),P('z',559.40,0,-1),[10.2,-2.4],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'x',v:10.579,arah:1}]}),
 V('s21',13,S50,P('y',417.96,0,1),P('z',559.40,0,-1),[-2.4,10.2],[-.7,7.2],150,{lapis:{lot:false},potong:[{paksi:'x',v:6.371,arah:-1}]}),
];
console.log(JSON.stringify(out));
