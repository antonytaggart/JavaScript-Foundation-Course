const values = [
    {
        strings: 'Hello',
        numbers: 12345,
        easyReadNumbers: 1_000_000,
        decimalNumbers: .5,
        booleans: true,
        objects: {
            width: 10,
            height: 20,
            length: 30,
        },
        arrays: [1, 2, 3, 4, 5],
        sums: 2 + 2,
        functions: function () {
            console.log('hello world')
        },
        nulls: null,
        undefineds: undefined,
        notANumbers: NaN,
    },
]

window.onload = function () {
    const box = document.getElementById('box')
    const valuesConverted = JSON.stringify(values)
    box.insertAdjacentHTML('afterbegin', valuesConverted)
}