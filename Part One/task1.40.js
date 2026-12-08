const fruitList = ["blueberry", "banana", "raspberry", "apple", "blackberry"]

function onlyBerries(fruit) {
    const berryList = []
    for (let i = 0; i < fruit.length; i++) {
        if (fruit[i].includes("berry")) {
            berryList.push(fruit[i])
        }
    }
    console.log(berryList)
}

onlyBerries(fruitList)