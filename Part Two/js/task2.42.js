function changeColourBlue(e) {
    if (e.target.id.startsWith('box')) {
        e.target.style.backgroundColor = 'lightblue'
    }
}

document.body.addEventListener('click', changeColourBlue)