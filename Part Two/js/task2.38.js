const textInput = document.getElementById('textInput')
const button = document.getElementById('button')
const textOutput = document.getElementById('textOutput')

function moveText() {
    const typedText = textInput.value
    textOutput.textContent = typedText
}

button.addEventListener('click', moveText, { once: true })