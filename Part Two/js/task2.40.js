const box = document.getElementById('box')

function changeColourGreen() {
    box.style.backgroundColor = 'green'
}
function changeColourBlue() {
    box.style.backgroundColor = 'blue'
}
function changeColourRed() {
    box.style.backgroundColor = 'red'
}
function changeColourBlack() {
    box.style.backgroundColor = 'black'
}
function changeColourPurple() {
    box.style.backgroundColor = 'purple'
}
function changeColourYellow() {
    box.style.backgroundColor = 'yellow'
}

box.addEventListener('click', changeColourGreen)
box.addEventListener('dblclick', changeColourBlue)
box.addEventListener('mouseover', changeColourRed)
box.addEventListener('mouseout', changeColourBlack)
box.addEventListener('mousedown', changeColourPurple)
box.addEventListener('wheel', changeColourYellow)