const britishBands = ["Beatles", "Rolling Stones", "Who", "Kinks", "Cure"]

function nameCorrector(bands) {
    for (let i = 0; i < bands.length; i++) {
        bands[i] = "The " + bands[i]
    }
    console.log(bands)
}

nameCorrector(britishBands)