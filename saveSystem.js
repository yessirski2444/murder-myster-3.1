let currentSaveSlot = 1

function newGame()
{

document.getElementById("menu").style.display="none"

startGame()

}

function loadGame(slot)
{

currentSaveSlot = slot

document.getElementById("menu").style.display="none"

startGame()

}

function saveGame(data)
{

localStorage.setItem(
"murderTownSave"+currentSaveSlot,
JSON.stringify(data)
)

}