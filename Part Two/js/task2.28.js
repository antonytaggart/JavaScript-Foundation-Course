window.onload = function () {
    const first = document.getElementById('first')
    const second = document.getElementById('second')
    const third = document.getElementById('third')
    const fourth = document.getElementById('fourth')

    const newElementOne = document.createElement('b')
    newElementOne.textContent = 'before'
    first.before(newElementOne)

    const newElementTwo = document.createElement('div')
    newElementTwo.textContent = 'after'
    second.after(newElementTwo)

    const newElementThree = document.createElement('article')
    newElementThree.textContent = 'prepend'
    third.prepend(newElementThree)

    const newElementFour = document.createElement('section')
    newElementFour.textContent = 'append'
    fourth.append(newElementFour)
}