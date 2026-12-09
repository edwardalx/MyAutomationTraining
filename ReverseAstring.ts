let A = "I am invinsible"
let B = "Mississippi"
let c = []
console.log(A)
console.log(A.split("").reverse().join(""))
// c.push(B)
// console.log(c[0].reverse())
console.log(B.length)
console.log(B[0])

for (let i = 0; i < B.length; i++) {
    c.push(B[i])
}

console.log(c.slice( 5 ).join(""))
let result = ""
c.forEach((char) => {
    // result += char
    result  = result.concat(char)
})
console.log(result)

export {}

