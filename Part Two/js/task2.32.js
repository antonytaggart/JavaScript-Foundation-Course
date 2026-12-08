window.onload = function () {
    const elementNode = document.getElementById('div1')
    const textNode = elementNode.childNodes[0]
    elementNode.after(textNode)
}