let residents = []
let murdererID

function createNPCs()
{

let names =
[
"John","Maria","Sara","David","Ahmed",
"Priya","Carlos","Emma","Kenji","Lucas",
"Fatima","Noah","Elena","Jacob","Liu"
]

for(let i=0;i<names.length;i++)
{

let npc = {}

npc.id = i
npc.name = names[i]

npc.suspicion = Math.random()

npc.memory = []

let geo = new THREE.CapsuleGeometry(.5,1.2,4,8)

let mat = new THREE.MeshStandardMaterial({
color:Math.random()*0xffffff
})

let mesh = new THREE.Mesh(geo,mat)

mesh.position.x = Math.random()*80-40
mesh.position.z = Math.random()*80-40
mesh.position.y = 1

scene.add(mesh)

npc.mesh = mesh

residents.push(npc)

}

murdererID = Math.floor(Math.random()*residents.length)

}