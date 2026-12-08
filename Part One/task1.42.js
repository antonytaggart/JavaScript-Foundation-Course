const britishBands = ["Beatles", "Rolling Stones", "Who", "Kinks", "Cure"]

function addThe(band) {
    return "The " + band
}

function nameCorrector(bands) {
    const amendedBandList = bands.map(addThe)
    console.log(amendedBandList)
}

nameCorrector(britishBands)