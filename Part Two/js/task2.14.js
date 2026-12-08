window.onload = function () {
    const startingPointNode = document.querySelector('#startingNode')
    const parentNode = startingPointNode.parentNode
    const childrenNodes = parentNode.children
    console.log(childrenNodes)

    const childrenArray = Array.from(childrenNodes)
    console.log(childrenArray)

    const siblingArray = childrenArray.filter(function (child) {
        return child !== startingPointNode
    })
    
    console.log(siblingArray)
}