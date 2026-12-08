window.onload = function () {
    const divElement = document.getElementById('box')
    divElement.prepend('This is new text. ')
    divElement.append(' This is also new text.')

    divElement.normalize()

    console.log(divElement.childNodes)
}