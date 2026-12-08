window.onload = function () {
    const h1s = document.querySelectorAll('h1')
    const h1IdAttribute = h1s[0].getAttribute('id')
    const h1ClassAttributes = h1s[0].getAttribute('class')
    console.log("h1's ID: " + h1IdAttribute)
    console.log("h1's Classes: " + h1ClassAttributes)
}