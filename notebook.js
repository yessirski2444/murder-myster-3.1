let clues = []

function addClue(text)
{

clues.push(text)

updateNotebook()

}

function updateNotebook()
{

let box = document.getElementById("notebook")

box.innerHTML = "<b>Detective Notebook</b><br><br>"

clues.forEach(c=>{
box.innerHTML += "- "+c+"<br>"
})

}