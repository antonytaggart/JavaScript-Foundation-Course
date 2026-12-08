let forename1 = "David"
let surname1 = "Smith"
let space = " "
let myName1 = "My name is " + forename1 + space + surname1

console.log(myName1)

let myName2 = "My name is "

myName2 += forename1
myName2 += space
myName2 += surname1

console.log(myName2)

let myName3 = `My name is ${forename1} ${surname1}`

console.log(myName3)