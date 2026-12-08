const randomNumbers = [1, 7, 2, 6, 10, 9, 5, 3, 8, 4]

function numberRemoval(numberList) {
    for (let i = numberList.length - 1; i >= 0; i--) {
        if (numberList[i] >= 4 && numberList[i] <= 7) {
            numberList.splice(i, 1)
        }
    }
    console.log(numberList)
}

numberRemoval(randomNumbers)