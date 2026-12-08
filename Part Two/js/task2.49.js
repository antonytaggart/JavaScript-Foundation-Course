window.onload = async function getPaintingsData() {
    try {
        const response =
            await fetch('https://javascriptfoundationcourse.com/paintings.json')

        if (!response.ok) {
            throw new Error('Network response was not ok')
        }

        const paintings = await response.text()

        const box = document.getElementById('container')
        box.innerText = paintings
        console.log(paintings)
    }

    catch (error) {
        console.error('Error fetching data:', error)
    }
}