const paintingsData =
    fetch('https://javascriptfoundationcourse.com/paintings.json')

console.log(paintingsData)

const box = document.getElementById('container')
box.innerText = paintingsData