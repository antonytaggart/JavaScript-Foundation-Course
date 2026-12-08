window.onload = function () {
    const startingPointNode = document.querySelector('#startingNode')
    console.log('This is the starting point node:')
    console.log(startingPointNode)

    const olderSibling = startingPointNode.previousElementSibling
    console.log("This is the starting point node's older sibling:")
    console.log(olderSibling)

    const youngerSibling = startingPointNode.nextSibling
    console.log("This is the starting point node's younger sibling:")
    console.log(youngerSibling)
}