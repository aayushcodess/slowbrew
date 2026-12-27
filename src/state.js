const base={x:0,y:0,s:1,cam:7,ry:0,rz:0,bg:'#1c100a',light:'#fff1dc',ice:0,splash:0,trio:0,beans:.35,cherry:0,pour:0,fill:0,show:1}
const p=o=>({...base,...o})
// one pose per <section>, in page order
export const poses=[p({y:-.2,s:.95}),p({cam:5.2,ry:2,rz:-.22,x:.9,bg:'#4a2408',light:'#ffad45'}),
p({ry:4,x:-.8,s:.85,ice:1,bg:'#2a160b'}),p({ry:6.3,splash:1,bg:'#5a3217',light:'#ffc178'}),
p({ry:12.57,trio:1,s:.62,y:.16,beans:0}),
p({x:1.6,s:.7,ry:14,beans:1,cherry:1,show:0,bg:'#e9dcc3'}),p({x:1.6,s:.7,beans:1,show:0,bg:'#e9dcc3'}),
p({x:1.6,s:.8,ry:15,beans:.5,show:0,fill:.9,bg:'#d9c3a0'}),p({x:1.4,s:.85,ry:18.85,beans:.2,bg:'#e9dcc3'}),
p({x:.7,y:1.1,s:.65,ry:19,rz:1.9,pour:1,fill:0,beans:0}),
p({x:1.9,s:.75,ry:24,beans:1,bg:'#c98a45'}),p({x:2.4,y:-.6,s:.55,ry:26,bg:'#e9dcc3'}),p({y:-1.1,s:.6,ry:31.4})]
export const S={...poses[0],flavor:0,mx:0,my:0,flow:0}
export const flavors=[{name:'Classic Black',note:'Clean, smooth and beautifully balanced.',can:'#17100d',ink:'#f0e2c8',bg:'#1c100a',light:'#ffe2b8'},
{name:'Vanilla Cloud',note:'Soft vanilla with a mellow cold brew finish.',can:'#eadbb8',ink:'#4a2c18',bg:'#8a6a45',light:'#fff6e4'},
{name:'Mocha Night',note:'Rich cocoa blended with deep coffee notes.',can:'#5b231b',ink:'#f2c98f',bg:'#24100f',light:'#ff9a6a'}]
