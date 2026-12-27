import {useLayoutEffect,useMemo,useRef} from 'react'
import * as T from 'three'
import {useFrame} from '@react-three/fiber'
import {S,flavors} from './state'
const rand=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)}
function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const brushed=canvas(512,512,g=>{g.fillStyle='#ccc';g.fillRect(0,0,512,512);for(let i=0;i<1400;i++){const v=150+rand(i)*105;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rand(i+1)*512,rand(i+2)*512,40+rand(i+3)*200,1)}})
const grain=canvas(512,512,g=>{for(let i=0;i<16000;i++){const v=110+rand(i)*36;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(rand(i+1)*512,rand(i+2)*512,2,2)}})
grain.repeat.set(3,2)
function label(f){const t=canvas(2048,1024,g=>{g.fillStyle=f.can;g.fillRect(0,0,2048,1024);g.fillStyle=g.strokeStyle=f.ink;g.textAlign='center'
 g.fillRect(0,70,2048,5);g.fillRect(0,950,2048,5)
 for(const x of[512,1536]){g.font='700 30px Manrope,sans-serif';g.fillText('SMALL BATCH, STEEPED COLD',x,145)
  g.font='600 205px Fraunces,serif';g.fillText('SLOW',x,370);g.fillText('BREW',x,550)
  g.lineWidth=5;g.beginPath();g.ellipse(x,645,28,46,.6,0,7);g.stroke();g.beginPath();g.moveTo(x+24,607);g.bezierCurveTo(x-30,640,x+30,655,x-24,683);g.stroke()
  g.font='300 76px Fraunces,serif';g.fillText(f.name,x,790);g.font='700 34px Manrope,sans-serif';g.fillText('COLD BREW COFFEE',x,855);g.font='400 30px Manrope,sans-serif';g.fillText('250 ml',x,915)}
 for(let i=0,x=975;x<1070;i++){const w=2+Math.floor(rand(i)*3)*2;g.fillRect(x,760,w,120);x+=w+4}})
 t.colorSpace=T.SRGBColorSpace;t.offset.x=.25;return t}
const lathe=a=>new T.LatheGeometry(a.map(p=>new T.Vector2(...p)),96)
const base=lathe([[0,-1.44],[.3,-1.45],[.52,-1.5],[.66,-1.62],[.7,-1.66],[.75,-1.66],[.79,-1.6],[.835,-1.5],[.84,-1.45]])
const top=lathe([[.84,1.36],[.835,1.42],[.81,1.49],[.75,1.58],[.725,1.61],[.73,1.66],[.715,1.685],[.695,1.67],[.68,1.58],[.665,1.56],[.64,1.57],[.62,1.595],[.4,1.6],[0,1.6]])
const body=new T.CylinderGeometry(.84,.84,2.81,96,1,true)
function tabGeo(){const s=new T.Shape();s.absarc(0,.2,.17,0,Math.PI);s.absarc(0,-.17,.13,Math.PI,Math.PI*2);const h=new T.Path();h.absellipse(0,.19,.095,.09,0,Math.PI*2);s.holes.push(h)
 return new T.ExtrudeGeometry(s,{depth:.02,bevelSize:.015,bevelThickness:.012,bevelSegments:3,curveSegments:24})}
const tab=tabGeo(), drop=new T.SphereGeometry(1,10,8)
const alu=<meshPhysicalMaterial color="#d9d8d6" metalness={1} roughness={.34} roughnessMap={brushed} envMapIntensity={1.25}/>
function Drops({mobile}){const ref=useRef(),n=mobile?90:260
 useLayoutEffect(()=>{const o=new T.Object3D();for(let i=0;i<n;i++){const a=rand(i+9)*Math.PI*2,s=.006+rand(i+4)**4*.032
  o.position.set(Math.sin(a)*.842,-1.4+rand(i+17)*2.7,Math.cos(a)*.842);o.rotation.y=a;o.scale.set(s,s*(1+rand(i+2)*.5),s*.55);o.updateMatrix();ref.current.setMatrixAt(i,o.matrix)}
  ref.current.instanceMatrix.needsUpdate=true},[n])
 return <instancedMesh ref={ref} args={[drop,null,n]}><meshPhysicalMaterial color="#fff" transparent opacity={.28} roughness={.03} metalness={.3} clearcoat={1} envMapIntensity={2.4} depthWrite={false}/></instancedMesh>}
export default function Can({i,mobile}){const map=useMemo(()=>label(flavors[i]),[i])
 const hole=useRef(),pull=useRef()
 useFrame(()=>{const k=T.MathUtils.smoothstep(S.pour,.3,.8);hole.current.visible=k>.02;hole.current.scale.set(k,k*1.25,1);pull.current.rotation.x=Math.sin(k*Math.PI)*.5+k*.12})
 return <group>
 <mesh geometry={body} position-y={-.045}><meshPhysicalMaterial map={map} metalness={.4} roughness={.36} clearcoat={1} clearcoatRoughness={.14} bumpMap={grain} bumpScale={.35}/></mesh>
 <mesh geometry={base}>{alu}</mesh><mesh geometry={top}>{alu}</mesh>
 <group rotation-y={-Math.PI/2}>
  <mesh ref={hole} position={[0,1.604,.37]} rotation-x={-Math.PI/2}><circleGeometry args={[.17,32]}/><meshBasicMaterial color="#120804"/></mesh>
  <mesh position={[0,1.606,.37]} rotation-x={Math.PI/2} scale={[1,1.25,1]}><torusGeometry args={[.17,.008,8,40]}/>{alu}</mesh>
  <group ref={pull} position={[0,1.625,.08]}><mesh geometry={tab} position-z={-.08} rotation-x={-Math.PI/2}>{alu}</mesh>
  <mesh position-y={.035} scale={[1,.4,1]}><sphereGeometry args={[.055,20,12]}/>{alu}</mesh></group></group>
 <Drops mobile={mobile}/></group>}
