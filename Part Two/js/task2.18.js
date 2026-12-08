window.onload = function () {
    const styleNode = document.querySelector('style')
    const textNode = styleNode.firstChild
    textNode.textContent =
    `body {
        background-color: grey;
    }
    h1 {
        background-color: lightblue;
    }
    p {
        background-color: lightpink;
    }
    .textbox1 {
        background-color: lightyellow;
        margin: 3em;
        padding: 3em;
    }`
}