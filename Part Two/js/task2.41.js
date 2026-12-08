const box = document.getElementById('box')

function changeColourGreen(e) {
    box.style.backgroundColor = 'green'
    console.log(e)
}
function changeColourBlack() {
    box.style.backgroundColor = 'black'
}

box.addEventListener('click', changeColourGreen)
box.addEventListener('mouseout', changeColourBlack)