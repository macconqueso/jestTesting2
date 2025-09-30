function findAverage(arr) {
    ans = arr.reduce((sum, currentValue) => sum + currentValue, 0) / arr.length
    return ans
}

function findLength(arr) {
    ans = arr.length
    return ans
}

function findDuplicate(names) {
    const seen = new Set();
    for (let name of names) {
        if (seen.has(name)) {
            return `${true}: ${name}`
        }
        seen.add(name)
    }
    return false
}

function lookUpName(names, name) {
    if (name == "me") {
        throw Error("Invalid input")
    }
    if (names.includes(name)) {
        return true
    }
    return false
}

const numbersArray = [4, -10, 0, 75, 3.14, 100, -2, 5, 5, 0];

const firstNamesArray = [
    "Alice",
    "Bob",
    "Charlie",
    "David",
    "Eve",
    "Frank",
    "Grace",
    "Heidi",
    "Ivy",
    "Charlie" // Duplicate for testing!!!
  ];

// const testA = findAverage(numbersArray)
// console.log(`The average of the array of numbers is ${testA}`)

// const testB = findLength(numbersArray)
// console.log(`The average of the array of numbers is ${testB}`)

const testC = findDuplicate(firstNamesArray)
console.log(`Response: ${testC}`)

const nombre = "Ivy"
const testD = lookUpName(firstNamesArray, nombre)
console.log(`Is ${nombre} present? ${testD}`)

module.exports = {
    findA: findAverage,
    findL: findLength,
    findDup: findDuplicate,
    findName: lookUpName,
    numData: numbersArray,
    nameData: firstNamesArray
}