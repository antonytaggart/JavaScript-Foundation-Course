const england = {
    capital: "London",
    population: 57000000,
    size: "132,932 square kilometres"
}

Object.defineProperty(england, "currency", {
    value: "Pound Sterling", 
    writable: true,
    configurable: true,
    enumerable: true
})

console.log(england)