window.onload = function () {
    const originalNode = document.getElementById('originalNode')
    const cloneTrueLocation = document.getElementById('trueContainer')
    const cloneFalseLocation = document.getElementById('falseContainer')

    const cloneTrue = originalNode.cloneNode(true)
    const cloneFalse = originalNode.cloneNode(false)

    cloneTrueLocation.append(cloneTrue)
    cloneFalseLocation.append(cloneFalse)
}