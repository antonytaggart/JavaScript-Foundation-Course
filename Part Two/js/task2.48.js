const paintingsData =
    fetch('https://javascriptfoundationcourse.com/paintings.json')

        .then(function (response) {
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.text()
        })

        .then(function (paintings) {
            const box = document.getElementById('container')
            box.innerText = paintings
            console.log(paintings)
        })

        .catch(function (error) {
            console.error('Error fetching data:', error)
        })