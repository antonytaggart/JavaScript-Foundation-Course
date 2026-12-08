const britishBands = ["Beatles", "Rolling Stones", "Who", "Kinks", "Cure"]

function nameCorrector(bands) {
    const amendedBandList = bands.map(function (band) {
        return "The " + band
    })
    console.log(amendedBandList)
}

nameCorrector(britishBands)