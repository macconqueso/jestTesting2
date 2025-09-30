const { findA, findL, findDup, findName, numData, nameData } = require('./main.js')

describe('Tests for the functions of the number array', () => {
    // Find average
    test('Should find the average of the numbers within the array', () => {
        expect(findA(numData)).toBe(18.014);
    })
    // Find length of array
    test('Should return the length of the array', () => {
        expect(findL(numData)).toBe(10)
    })
})

describe('Tests for the functions of the name array', () => {
    // Find duplicate e.g. true: Charlie
    test('Should discover if there is a duplicate name', () => {
        const correctResponse = true + ": Charlie"
        expect(findDup(nameData)).toEqual(correctResponse)
    })
    // Return true if name is present
    test("Return true if name is present", () => {
        expect(findName(nameData, "Alexandra")).toBeFalsy()
        expect(findName(nameData, "Ivy")).toBeTruthy()
    })
    // Throw error for input "me"
    test("Throw error if the input 'me' is used", () => {
        expect(() => {
            findName(nameData, "me");
        }).toThrow("Invalid input");
    })
    
})
