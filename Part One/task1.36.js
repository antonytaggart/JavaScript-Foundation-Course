const britishBands = ["Beatles", "Rolling Stones", "Who", "Kinks", "Cure"]

function nameCorrector(bands) {
    for (let element = 0; element !== 5; element = element + 1) {
        bands[element] = "The " + bands[element]
    }
    console.log(bands)
}

nameCorrector(britishBands)