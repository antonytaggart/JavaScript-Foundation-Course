const box = document.getElementById('box')

function changeColourGreen() {
    box.style.backgroundColor = 'lightgreen'
}
function changeColourBlue() {
    box.style.backgroundColor = 'lightblue'
}

box.addEventListener('click', changeColourGreen)
box.addEventListener('dblclick', changeColourBlue)