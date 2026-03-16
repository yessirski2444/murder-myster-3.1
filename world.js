let sun
let time = 0

function createWorld()
{

scene.background = new THREE.Color(0x87CEEB)

sun = new THREE.DirectionalLight(0xffffff,1)

sun.position.set(20,40,20)

scene.add(sun)

const ambient = new THREE.AmbientLight(0xffffff,.4)

scene.add(ambient)

let groundGeo = new THREE.PlaneGeometry(300,300)

let groundMat = new THREE.MeshStandardMaterial({
color:0x3cb043
})

let ground = new THREE.Mesh(groundGeo,groundMat)

ground.rotation.x = -Math.PI/2

scene.add(ground)

createTownBuildings()

}

function createTownBuildings()
{

for(let i=0;i<30;i++)
{

let geo = new THREE.BoxGeometry(6,6,6)

let mat = new THREE.MeshStandardMaterial({
color:0x8B4513
})

let building = new THREE.Mesh(geo,mat)

building.position.x = Math.random()*200-100
building.position.z = Math.random()*200-100
building.position.y = 3

scene.add(building)

}

}

function updateDayNight()
{

time += .001

sun.position.x = Math.sin(time)*50
sun.position.y = Math.cos(time)*50

}