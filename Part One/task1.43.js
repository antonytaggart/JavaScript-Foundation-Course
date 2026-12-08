const randomNumbers = [3, 7, 2, 8, 1, 6, 4, 9, 10, 5]

function evenNumbersFilter(numberList) {
    const evenNumbers = numberList.filter(function (number) {
        return number % 2 === 0
    })
    console.log(evenNumbers)
}

evenNumbersFilter(randomNumbers)