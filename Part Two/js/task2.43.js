const parentBox = document.getElementById('parentBox')
const childBox = document.getElementById('childBox')

parentBox.addEventListener('click', function () {
    parentBox.style.backgroundColor = 'lightblue'
})

childBox.addEventListener('click', function (e) {
    e.stopPropagation()
    childBox.style.backgroundColor = 'lightgreen'
})