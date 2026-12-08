window.onload = function () {
    const boldTags = document.getElementsByTagName('b')
    for (let i = 0; i < boldTags.length; i++) {
        const boldText = boldTags[i].innerText
        console.log(boldText)
    }
}