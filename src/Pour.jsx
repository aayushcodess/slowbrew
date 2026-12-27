import {useImperativeHandle,useMemo,useRef} from 'react'
import * as T from 'three'
const N=48,R=12,clamp=T.MathUtils.clamp
const coffee=<meshPhysicalMaterial color="#5a2a0c" roughness={.06} clearcoat={1} metalness={.2}/>
export default function Pour({ref}){
 const tube=useRef(),drops=useRef(),ring=useRef(),root=useRef()
 const geo=useMemo(()=>new T.CylinderGeometry(1,1,1,R,N,true),[]),o=useMemo(()=>new T.Object3D(),[])
 useImperativeHandle(ref,()=>({update(a,b,flow,on,t){
  const head=clamp(flow/.1,0,1),tail=clamp((flow-.92)/.08,0,1)
  root.current.visible=on&&flow>.001&&tail<.999;if(!root.current.visible)return
  const p=geo.attributes.position,n=geo.attributes.normal,dx=b.x-a.x,dy=b.y-a.y
  for(let i=0;i<=N;i++){const s=i/N,u=T.MathUtils.lerp(tail,head,s),tx=dx,ty=2*dy*u,l=Math.hypot(tx,ty)||1
   const r=(.075-.03*u)*(1+.16*Math.sin(u*28-t*17)+.08*Math.sin(u*61-t*29))*Math.min(1,.25+Math.min(s,1-s)*9)
   for(let j=0;j<=R;j++){const q=j/R*Math.PI*2,nx=-ty/l*Math.cos(q),ny=tx/l*Math.cos(q),nz=Math.sin(q),k=i*(R+1)+j
    p.setXYZ(k,a.x+dx*u+nx*r,a.y+dy*u*u+ny*r,a.z+(b.z-a.z)*u+nz*r);n.setXYZ(k,nx,ny,nz)}}
  p.needsUpdate=n.needsUpdate=true
  const hit=head>.98&&tail<.1;drops.current.visible=ring.current.visible=hit
  for(let i=0;i<22;i++){const life=(t*2.2+i*.137)%1,q=i*2.4,d=life*(.12+(i%5)*.05)
   o.position.set(b.x+Math.cos(q)*d,b.y+Math.sin(life*Math.PI)*(.1+(i%4)*.06),b.z+Math.sin(q)*d);o.scale.setScalar(.03*(1-life));o.updateMatrix();drops.current.setMatrixAt(i,o.matrix)}
  drops.current.instanceMatrix.needsUpdate=true
  const w=(t*1.8)%1;ring.current.position.set(b.x,b.y+.012,b.z);ring.current.scale.setScalar(.1+w*.35);ring.current.material.opacity=.8*(1-w)
 }}),[geo,o])
 return <group ref={root} visible={false}>
  <mesh ref={tube} geometry={geo} frustumCulled={false}>{coffee}</mesh>
  <instancedMesh ref={drops} args={[null,null,22]} frustumCulled={false}><sphereGeometry args={[1,8,6]}/>{coffee}</instancedMesh>
  <mesh ref={ring} rotation-x={-Math.PI/2}><ringGeometry args={[.8,1,40]}/><meshBasicMaterial color="#d9a066" transparent depthWrite={false}/></mesh>
 </group>}
