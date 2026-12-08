window.onload = function () {
    const mainHeader = document.querySelector('#poem')
    mainHeader.classList.replace('greyText', 'blueText')
    mainHeader.classList.remove('italicText')
    mainHeader.classList.add('border')
    console.log(mainHeader.classList)
}