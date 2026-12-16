import * as THREE from './vendor/three.module.min.js'

// Ejes de la maqueta: x y z en planta, y vertical. Se dibuja solo al cambiar la vista.
export function buildSite(host,onPick){
 const T=THREE
 let renderer
 try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}
 catch{host.textContent='WebGL no está disponible en este navegador. Puedes recorrer las estaciones y resolver el caso con los botones.';return {dispose(){},update(){},move(){}}}
 const canvas=renderer.domElement
 host.append(canvas)
 canvas.setAttribute('aria-label','Obra 3D. Arrastra para girar o usa los controles bajo la maqueta.')
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-10,10,8,-8,.1,100)
 const sun=new T.DirectionalLight(0xfff1d4,2.25)
 sun.position.set(-8,16,7)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.bias=-.0005
 scene.add(new T.HemisphereLight(0xe8f6ff,0xd6c6ad,1.75),sun)
 const materials=new Map(),geos=[new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,16),new T.ConeGeometry(.5,1,8)]
 const groups=Array.from({length:7},(_,i)=>{const g=new T.Group();g.userData.site=i;scene.add(g);return g})
 let root=scene
 function part(x,y,z,w,h,d,color,type=0){
 if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.83}))
 const o=new T.Mesh(geos[type],materials.get(color))
 o.position.set(x,y,z);o.scale.set(w,h,d)
 o.castShadow=o.receiveShadow=true;root.add(o);return o
 }
 function beam(a,b,r,c){
 const start=new T.Vector3(...a),v=new T.Vector3(...b).sub(start)
 const o=part(...start.addScaledVector(v,.5).toArray(),r,v.length(),r,c)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o
 }
 const yellow=0xffb423,ink=0x263644,glass=0x397793,white=0xf3eee1,concrete=0xb8c6c7,orange=0xde6230,teal=0x188785
 part(0,-.46,0,16,.85,12,0x384545)
 part(0,-.07,0,16,.14,12,0xd2bd9e)
 part(0,.02,4.8,16,.05,2.2,0x52616a)
 for(let i=-7;i<8;i+=2)part(i,.055,4.8,.95,.02,.08,white)
 for(const z of [-5.8,3.65])for(let i=-7.6;i<8;i+=.8){
 if(z>0&&Math.abs(i)<2)continue
 part(i,.21,z,.75,.38,.16,Math.round((i+7.6)/.8)%2?white:orange)
 }
 for(const x of [-7.4,7.4])for(const z of [-5,-1.4,2.9]){
 part(x,.65,z,.15,1.3,.15,0x936945)
 part(x,1.33,z,1.13,1.85,1.13,0x317863,2)
 part(x,1.97,z,.85,1.3,.85,0x52956a,2)
 }
 // Grúa torre con celosía, contrapeso, cable y gancho.
 const cx=3.6,cz=-4.65
 part(cx,.19,cz,1.5,.38,1.5,ink)
 for(const a of [-.28,.28])for(const b of [-.28,.28])part(cx+a,3.3,cz+b,.09,6.6,.09,yellow)
 for(let i=0;i<8;i++){
 const h=.8*i
 for(const side of [-.28,.28]){
 beam([cx-.28,h,cz+side],[cx+.28,h+.8,cz+side],.065,yellow)
 beam([cx+side,h,cz-.28],[cx+side,h+.8,cz+.28],.065,yellow)
 }
 part(cx,h,cz,.66,.065,.66,yellow)
 }
 part(1,6.3,cz,10,.16,.52,yellow)
 part(1,6.78,cz,10,.08,.15,yellow)
 for(let i=-4;i<6;i+=.5)beam([i,6.32,cz],[i+.25,6.78,cz],.07,yellow)
 part(5.5,6.07,cz,1,.64,.8,ink)
 part(3,5.93,cz,.8,.8,.83,white)
 part(3,6.04,cz+.43,.6,.47,.04,glass)
 part(cx,7.05,cz,.14,1.45,.14,yellow)
 for(const x of [-3,5.8])beam([cx,7.72,cz],[x,6.75,cz],.045,ink)
 part(-2,5.35,cz,.04,1.9,.04,ink)
 part(-2,4.32,cz,.24,.28,.2,yellow)
 // Banco móvil y oficina técnica.
 function cabin(x,z,color,bank){
 part(x,.86,z,3,1.7,1.9,white)
 part(x,1.8,z,3.25,.23,2.1,color)
 part(x,.17,z,3.05,.24,1.95,color)
 for(const dx of [-.9,.05])part(x+dx,1.05,z+.96,.78,.68,.04,glass)
 part(x+.97,.79,z+.96,.62,1.4,.08,ink)
 part(x+1.51,1,z,.05,.64,1.1,glass)
 if(bank){
 for(let i=-1;i<=1;i++)part(x+i,.94,z+1.16,.13,1.74,.13,white,1)
 part(x,1.87,z+1.1,3.25,.27,.6,color)
 }else for(let i=-1;i<=1;i++)part(x+i*.7,1.98,z,.63,.12,1,glass)
 }
 root=groups[0];cabin(-5.4,-4.1,teal,true)
 root=groups[6];cabin(5.48,-2.03,0x4476bb,false)
 // Bodega con estantes y ocho paquetes de madera.
 root=groups[2]
 part(-5.3,.07,.33,3.6,.14,4.45,concrete)
 part(-6.98,.98,.33,.12,1.95,4.45,teal)
 part(-5.3,.98,-1.83,3.6,1.95,.12,teal)
 for(const z of [-1.7,2.4])part(-3.62,1,z,.13,2,.13,ink)
 part(-6.66,2.07,.33,.85,.16,4.55,teal)
 const lots=[]
 for(let i=0;i<8;i++){
 const g=new T.Group();groups[2].add(g);root=g;lots.push(g)
 const x=-6.08+(i%2)*1.55,z=-1.23+Math.floor(i/2)*1.03
 for(let k=0;k<4;k++)part(x,.26+.18*k,z,1.34,.155,.84,k%2?0xe9a15d:0xf1bc7c)
 for(const dx of [-.38,.38])part(x+dx,.53,z,.065,.76,.87,ink)
 }
 // Esqueleto de hormigón, cerramientos y terminaciones.
 root=groups[3]
 const phases=[]
 for(let i=0;i<3;i++){
 const g=new T.Group();groups[3].add(g);root=g;phases.push(g)
 const h=i*1.4
 part(0,h+.12,-2,5.5,.24,3.8,concrete)
 for(const x of [-2.52,0,2.52])for(const z of [-3.65,-.35])part(x,h+.85,z,.25,1.38,.25,white)
 }
 const walls=new T.Group();groups[3].add(walls);root=walls
 for(let i=0;i<3;i++){
 const h=i*1.4+.83
 part(0,h,-2,5,1.18,3.32,i===0?orange:white)
 for(const side of [-1,1]){
 for(const x of [-1.77,-.7,.7,1.77])part(x,h,-2+1.68*side,.85,.84,.06,glass)
 for(const z of [-2.8,-1.2])part(2.52*side,h,z,.07,.78,1.05,glass)
 }
 }
 part(0,4.25,-2,5.62,.2,3.92,ink)
 part(.7,4.52,-2,1.2,.42,1.1,white)
 // Excavadora sobre orugas, cabina, brazo articulado y cucharón.
 root=groups[1]
 for(const z of [1.57,2.62]){
 part(-1.2,.32,z,2.52,.54,.48,ink)
 for(let i=0;i<5;i++)part(-2.14+i*.47,.32,z,.4,.52,.4,0x61737d,1).rotation.x=Math.PI/2
 for(let i=0;i<11;i++)part(-2.36+i*.23,.6,z,.18,.06,.52,ink)
 }
 part(-1.25,.83,2.1,2.4,.42,1.56,yellow)
 part(-1.87,1.23,2.1,1.1,.55,1.48,yellow)
 part(-.81,1.53,2.39,1,1.07,.94,glass)
 part(-.81,2.1,2.39,1.13,.14,1.09,ink)
 for(const x of [-1.29,-.33])part(x,1.55,2.87,.08,1,.08,ink)
 const pivots=[[-.45,1.13,1.8],[.77,2.74,1.8],[1.62,2.54,1.8],[2.24,.61,1.8]]
 pivots.slice(1).forEach((v,i)=>beam(pivots[i],v,.28,yellow))
 beam([-.2,1.23,2],[1.02,2.52,2],.11,ink)
 for(const v of pivots)part(...v,.21,.35,.21,ink,1).rotation.x=Math.PI/2
 part(2.12,.44,1.8,.66,.65,.84,ink).rotation.z=.34
 part(1.8,.15,1.8,.64,.14,.86,ink)
 function person(x,z,c){
 for(const dx of [-.115,.115])part(x+dx,.25,z,.17,.48,.23,ink)
 part(x,.69,z,.47,.5,.32,c)
 part(x,.65,z,.49,.09,.34,white)
 part(x,1.07,z,.32,.3,.32,0xc8855c,1)
 part(x,1.25,z,.44,.14,.44,c,1)
 }
 root=groups[4];person(3.43,.24,orange);person(4.13,.7,yellow)
 root=groups[5];person(5.53,2.5,0x4f86c7)
 part(6.14,1.03,2.44,.075,2,.08,ink)
 part(6.14,1.67,2.44,1.26,.8,.12,teal)
 part(6.14,1.67,2.52,.85,.14,.03,white)
 const pins=[[-5.4,2.45,-4.1],[-1.2,2.7,2.5],[-5.3,2.1,.8],[0,4.9,-1.7],[3.5,1.68,.3],[5.84,2.52,2.5],[5.6,2.43,-2]]
 const markers=pins.map((pos,i)=>{
 const b=document.createElement('button')
 b.textContent=i+1;b.className='pin';b.title=host.dataset.names.split('|')[i];b.setAttribute('aria-label',b.title)
 b.onclick=()=>onPick(i);host.append(b);return b
 })
 let angle=.53,elev=.57,zoom=1,drag
 function draw(){
 const w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h,false)
 const half=Math.max(8.8,10.8*h/w)/zoom
 Object.assign(camera,{left:-half*w/h,right:half*w/h,top:half,bottom:-half})
 camera.position.set(30*Math.sin(angle)*Math.cos(elev),2+30*Math.sin(elev),30*Math.cos(angle)*Math.cos(elev))
 camera.lookAt(0,2,0);camera.updateProjectionMatrix()
 renderer.render(scene,camera)
 pins.forEach((v,i)=>{
 const p=new T.Vector3(...v).project(camera)
 markers[i].style.left=(p.x+1)*50+'%';markers[i].style.top=(1-p.y)*50+'%'
 markers[i].hidden=Math.abs(p.x)>.95||Math.abs(p.y)>.94
 })
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,elev]}
 canvas.onpointermove=e=>{
 if(!drag)return
 angle=drag[2]-(e.clientX-drag[0])*.009
 elev=Math.max(.25,Math.min(1.25,drag[3]+(e.clientY-drag[1])*.006));draw()
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
 if(!drag)return
 const click=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5;drag=null
 if(!click)return
 const r=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
 let obj=ray.intersectObjects(groups,true)[0]?.object
 while(obj&&obj.userData.site==null)obj=obj.parent
 if(obj)onPick(obj.userData.site)
 }
 const observer=new ResizeObserver(draw);observer.observe(host)
 return {
 move(cmd){
 if(cmd==='reset'){angle=.53;elev=.57;zoom=1}
 else if(cmd==='left'||cmd==='right')angle+=cmd==='left'?-.45:.45
 else zoom=Math.max(.72,Math.min(1.85,zoom+(cmd==='in'?.15:-.15)))
 draw()
 },
 update(index,title){
 const stocked=index===2&&['Comprar para bodega','Cemento a plazo','Recibir con anticipo','Compra con pagaré','Devolver sobrantes'].includes(title)
 lots.forEach((g,i)=>g.visible=i<(stocked?8:3))
 walls.visible=['Vivienda terminada','Costo de la entrega','Doble efecto de la venta','Obra ejecutada a crédito','Compra para sede propia'].includes(title)
 groups.forEach((group,i)=>group.traverse(o=>{
 if(!o.isMesh)return
 if(!o.userData.own){o.material=o.material.clone();o.userData.own=true}
 o.material.emissive.setHex(i===index?0x55430c:0)
 }))
 markers.forEach((b,i)=>b.classList.toggle('active',index===i))
 draw()
 },
 dispose(){observer.disconnect();groups.forEach(g=>g.traverse(o=>{if(o.isMesh)o.material.dispose()}));materials.forEach(m=>m.dispose());geos.forEach(g=>g.dispose());renderer.dispose()}
 }
}
