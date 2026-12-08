const paintings = [
    {
        title: 'Mona Lisa',
        artist: 'Leonardo da Vinci',
        date: 1503,
        subject: 'Portrait',
        style: 'High Renaissance',
    },
    {
        title: 'The Starry Night',
        artist: 'Vincent van Gogh',
        date: 1889,
        subject: 'Landscape',
        style: 'Post-Impressionism',
    }
]

window.onload = function () {
    const box = document.getElementById('box')
    const paintingsConverted = JSON.stringify(paintings)
    box.insertAdjacentHTML('afterbegin', paintingsConverted)
}