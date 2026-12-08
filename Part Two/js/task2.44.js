const inputBox = document.getElementById('inputBox')
const outputBox = document.getElementById('outputBox')

function moveText(e) {
    const typedText = inputBox.value
    if (e.key === 'Enter' && e.ctrlKey) {
        outputBox.textContent = typedText
        outputBox.style.fontWeight = 'bold'
        outputBox.style.fontStyle = 'normal'
    }
    else if (e.key === 'Enter' && e.shiftKey) {
        outputBox.textContent = typedText
        outputBox.style.fontWeight = 'normal'
        outputBox.style.fontStyle = 'italic'
    }
    else if (e.key === 'Enter') {
        outputBox.textContent = typedText
        outputBox.style.fontWeight = 'normal'
        outputBox.style.fontStyle = 'normal'
    }
}

inputBox.addEventListener('keydown', moveText)