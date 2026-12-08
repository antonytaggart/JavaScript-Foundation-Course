window.onload = function () {
    const startingPointNode = document.querySelector('#startingNode')
    console.log('This is the starting point node:')
    console.log(startingPointNode)

    const parent = startingPointNode.parentNode
    console.log("This is the starting point node's parent:")
    console.log(parent)

    const child = startingPointNode.childNodes
    console.log("This is the starting point node's child:")
    console.log(child)
}