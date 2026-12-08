const randomNumbers = [4, 7, 2, 9, 13, 10, 33]

function evenNumbersFilter(numberList) {
    const evenNumbers = []
    for (let i = 0; i < numberList.length; i++) {
        if (numberList[i] % 2 === 0) {
            evenNumbers.push(numberList[i])
        }
    }
    console.log(evenNumbers)
}

evenNumbersFilter(randomNumbers)