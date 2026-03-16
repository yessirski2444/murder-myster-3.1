let scene
let camera
let renderer

let keys = {}

function startGame()
{

scene = new THREE.Scene()

camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("gameCanvas"),
antialias:true
})

renderer.setSize(window.innerWidth,window.innerHeight)

createWorld()

createNPCs()

camera.position.set(0,5,15)

animate()

}

document.addEventListener("keydown",e=>{
keys[e.key]=true
})

document.addEventListener("keyup",e=>{
keys[e.key]=false
})

function movePlayer()
{

if(keys["w"]) camera.position.z -= .4
if(keys["s"]) camera.position.z += .4
if(keys["a"]) camera.position.x -= .4
if(keys["d"]) camera.position.x += .4

}

window.addEventListener("click",event=>
{

let mouse = new THREE.Vector2()

mouse.x = (event.clientX/window.innerWidth)*2-1
mouse.y = -(event.clientY/window.innerHeight)*2+1

let raycaster = new THREE.Raycaster()

raycaster.setFromCamera(mouse,camera)

let intersects = raycaster.intersectObjects(scene.children)

if(intersects.length>0)
{

let obj = intersects[0].object

let npc = residents.find(r=>r.mesh===obj)

if(npc)
{

talkToNPC(npc)

addClue("Talked to "+npc.name)

}

}

})

function animate()
{

requestAnimationFrame(animate)

movePlayer()

updateDayNight()

renderer.render(scene,camera)

}