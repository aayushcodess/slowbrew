import {useMemo,useRef} from 'react'
import {useFrame} from '@react-three/fiber'
import {Environment,Lightformer,ContactShadows} from '@react-three/drei'
import * as T from 'three'
import {S,flavors} from './state'
import Can from './Can'
import Pour from './Pour'
const L=T.MathUtils.lerp, rnd=i=>(Math.sin(i*91.7)*43758.5)%1
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
function beanGeo(){const g=new T.SphereGeometry(1,24,18),p=g.attributes.position
 for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k);if(z>0)z*=1-.55*Math.exp(-((x-.12*Math.sin(y*3))**2)*60);p.setXYZ(k,x*.7,y,z*.5)}
 g.computeVertexNormals();return g}
function Swarm({count,geo,kind,children}){const ref=useRef(),o=useMemo(()=>new T.Object3D(),[])
 useFrame(({clock})=>{const t=still?0:clock.elapsedTime,m=ref.current
 for(let i=0;i<count;i++){const a=rnd(i+1)*6.28+t*(kind==='drop'?.7:.05),r=kind==='drop'?1.25+Math.abs(rnd(i+7))*1.3:2+Math.abs(rnd(i+2))*3.5
 o.position.set(Math.cos(a)*r,rnd(i+3)*(kind==='drop'?1.8:3.2)+Math.sin(t*.5+i)*.15,Math.sin(a)*r*.6-(kind==='drop'?0:1))
 o.rotation.set(i+t*.2,i*2+t*.3,i);const v=kind==='bean'?S.beans*(i/count<S.beans?.17:0):kind==='drop'?S.splash*(.025+Math.abs(rnd(i+5))*.07):.008
 o.scale.setScalar(v);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
 m.instanceMatrix.needsUpdate=true
 if(kind==='bean')m.material.color.set('#4a2512').lerp(new T.Color('#a8231c'),S.cherry)})
 return <instancedMesh ref={ref} args={[geo,null,count]} frustumCulled={false}>{!geo&&<sphereGeometry args={[1,12,10]}/>}{children}</instancedMesh>}
const coffee=<meshPhysicalMaterial color="#4b2108" roughness={.08} clearcoat={1} metalness={.15}/>
const ice=<meshPhysicalMaterial color="#e8f6ff" transparent opacity={.38} roughness={.06} clearcoat={1} depthWrite={false}/>
export default function Scene({mobile}){
 const can=useRef(),trio=useRef([]),cubes=useRef(),splash=useRef(),glass=useRef(),liq=useRef(),pour=useRef(),cube=useRef(),A=useMemo(()=>new T.Vector3(),[]),B=useMemo(()=>new T.Vector3(),[]),key=useRef(),shadow=useRef(),m=useRef({x:0,y:0})
 const bean=useMemo(beanGeo,[])
 const ribbons=useMemo(()=>[0,1,2].map(k=>{const c=new T.CatmullRomCurve3(Array.from({length:14},(_,i)=>{const a=i*.55+k*2.1,r=1.3+.3*Math.sin(i+k)
  return new T.Vector3(Math.cos(a)*r,-1.4+i*.2+Math.sin(i*1.7+k)*.3,Math.sin(a)*r)}))
  const g=new T.TubeGeometry(c,160,.13,12),p=g.attributes.position,v=new T.Vector3()
  for(let s=0;s<=160;s++){const mid=c.getPointAt(s/160),w=Math.sin(s/160*Math.PI)*(1+.35*Math.sin(s*.3))
   for(let j=0;j<=12;j++){const n=s*13+j;v.fromBufferAttribute(p,n).sub(mid).multiplyScalar(w).add(mid);p.setXYZ(n,v.x,v.y,v.z)}}
  g.computeVertexNormals();return g}),[])
 useFrame(({camera,viewport,clock,size},dt)=>{const t=still?0:clock.elapsedTime,w=Math.min(1,size.width/1100),k=1-Math.exp(-dt*5)
  const o=m.current;o.x=L(o.x,still?0:S.mx,k);o.y=L(o.y,still?0:S.my,k)
  camera.position.set(o.x*.6,-o.y*.4+.25,S.cam*1.46+(mobile?3.6:0));camera.lookAt(0,0,0);
  const c=can.current;c.position.set(S.x*w,S.y+Math.sin(t)*.06-(mobile?.4:0),-S.ice*.7)
  const free=1-S.pour
  c.rotation.set(.11+o.y*.2*free+S.pour*.12,L(c.rotation.y,S.ry+(o.x*.6+Math.sin(t*.45)*.14)*free,k),S.rz+Math.sin(t*.7)*.012*free+S.flow*S.pour*.18)
  c.scale.setScalar(S.s*(mobile?.8:1))
  shadow.current.position.set(c.position.x,c.position.y-1.82*c.scale.x,c.position.z);shadow.current.visible=S.show>.5&&S.pour<.3
  trio.current.forEach((g,i)=>{if(!g)return;const slot=(i-S.flavor+3)%3,side=slot===0?0:slot===1?1:-1
   const solo=1-S.trio,vis=i===S.flavor?1:S.trio
   g.visible=vis>.01&&S.show>.02;g.scale.setScalar((side?.68*vis:1)*S.show)
   g.position.x=L(g.position.x,side*(mobile?1.5:2.5)*(1+solo*2),k);g.position.z=L(g.position.z,side?-1:0,k)})
  cubes.current.children.forEach((m,i)=>{const a=i*1.26+t*.15,far=1+(1-S.ice)*5
   m.position.set(Math.cos(a)*2*far*(mobile?.7:1),Math.sin(i*2.3)*1.5*far,Math.sin(a)*1.4);m.rotation.set(t*.3+i,t*.2+i,0);m.scale.setScalar(S.ice)})
  splash.current.position.copy(c.position);splash.current.rotation.y=S.splash*3+t*.2;splash.current.scale.setScalar(.4+S.splash*.7)
  splash.current.children.forEach(m=>{if(m.geometry.index&&m.isMesh&&!m.isInstancedMesh)m.geometry.setDrawRange(0,Math.floor(S.splash*160)*72)})
  splash.current.visible=S.splash>.01
  const g=glass.current,gv=Math.max(S.pour,Math.min(1,S.fill*2));g.visible=gv>.01;g.scale.setScalar(gv*(mobile?.75:1));g.position.x=-1*w-(1-S.pour)*.4
  const level=Math.max(S.fill,S.flow*.86),gs=g.scale.x,surf=g.position.y+(-1+2*level)*gs
  liq.current.scale.y=Math.max(.001,level);liq.current.position.y=-1+level
  cube.current.position.y=Math.max(-.85,-1+2*level)+Math.sin(t*2)*.025
  const aim=T.MathUtils.smoothstep(S.pour,0,1)
  c.updateMatrixWorld();A.set(-.55,1.62,0);c.localToWorld(A)
  c.position.x+=(g.position.x+.4*gs-A.x)*aim;c.position.y+=(g.position.y+1.15*gs+.38-A.y)*aim
  c.updateMatrixWorld();A.set(-.55,1.62,0);c.localToWorld(A)
  B.set(g.position.x-.05*gs,surf,A.z*.3)
  pour.current.update(A,B,S.flow,S.pour>.97,t)
  key.current.color.set(S.trio>.5?flavors[S.flavor].light:S.light)})
 return <>
 <ambientLight intensity={.18}/><directionalLight ref={key} position={[3,4,5]} intensity={1.5}/>
 <directionalLight position={[-5,2,-3]} intensity={3} color="#ffb066"/><directionalLight position={[5,1,-4]} intensity={2} color="#fff0dd"/>
 <Environment resolution={mobile?256:512} frames={1}>
  <Lightformer form="rect" intensity={5} position={[-3.5,.5,2.5]} scale={[.7,8,1]} target={[0,0,0]}/>
  <Lightformer form="rect" intensity={1.3} position={[-5,0,0]} scale={[3,7,1]} target={[0,0,0]} color="#ffe6c4"/>
  <Lightformer form="rect" intensity={3} position={[4,0,1]} scale={[.35,8,1]} target={[0,0,0]}/>
  <Lightformer form="rect" intensity={2.5} position={[0,5,1]} scale={[6,3,1]} target={[0,0,0]}/>
  <Lightformer form="rect" intensity={.5} position={[0,0,8]} scale={[10,6,1]} target={[0,0,0]} color="#c9a17a"/>
 </Environment>
 <group ref={can}>{flavors.map((_,i)=><group key={i} ref={e=>trio.current[i]=e}><Can i={i} mobile={mobile}/></group>)}</group>
 <group ref={cubes}>{[0,1,2,3,4].map(i=><mesh key={i}><boxGeometry args={[.6,.6,.6,3,3,3]}/>{ice}</mesh>)}</group>
 <group ref={splash}>{ribbons.map((g,i)=><mesh key={i} geometry={g}>{coffee}</mesh>)}<Swarm kind="drop" count={mobile?40:120}>{coffee}</Swarm></group>
 <group ref={glass} position-y={-.7}>
  <mesh><cylinderGeometry args={[.82,.68,2.3,48,1,true]}/><meshPhysicalMaterial transparent opacity={.22} roughness={0} clearcoat={1} side={T.DoubleSide} depthWrite={false}/></mesh>
  <mesh ref={liq}><cylinderGeometry args={[.74,.66,2,48]}/>{coffee}</mesh>
  <group ref={cube}>{[0,1,2].map(i=><mesh key={i} position={[(i-1)*.34,(i%2)*.08,.3-i*.2]} rotation={[i,i*2,.4]}><boxGeometry args={[.4,.4,.4]}/>{ice}</mesh>)}</group></group>
 <Pour ref={pour}/>
 <Swarm kind="bean" count={mobile?18:46} geo={bean}><meshStandardMaterial roughness={.45}/></Swarm>
 <Swarm kind="dust" count={mobile?50:150}><meshBasicMaterial color="#d99a52"/></Swarm>
 <group ref={shadow}><ContactShadows opacity={.6} blur={2.2} scale={7} far={2} resolution={mobile?128:256}/></group>
 </>}
