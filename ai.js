function talkToNPC(npc)
{

let playerText = prompt("Ask something")

let response = generateResponse(npc,playerText)

npc.memory.push(playerText)

document.getElementById("dialogue").innerText =
npc.name + ": " + response

}

function generateResponse(npc,input)
{

if(npc.id === murdererID)
{

let suspiciousLines =
[
"I already told you I was home.",
"Why do you keep asking me?",
"I didn't see anything."
]

return suspiciousLines[Math.floor(Math.random()*3)]

}

let normalLines =
[
"I heard shouting last night.",
"I saw someone near the river.",
"The bartender might know something.",
"This town feels strange lately."
]

return normalLines[Math.floor(Math.random()*4)]

}