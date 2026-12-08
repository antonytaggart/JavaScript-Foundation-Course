window.onload = function () {
    const parentElement = document.getElementById('parentElement')
    parentElement.replaceWith(...parentElement.childNodes)
}