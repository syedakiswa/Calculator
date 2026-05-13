// In my previous version of the code, I created 4 separate functions,
// and each function repeated the same logic for getting input values and performing operations.

// To improve my understanding, I created a new file to compare both approaches
// and to clearly see which one is better between the first version and this updated version.

// I am trying to think and build the logic on my own, so there may still be some mistakes in my code.
// However, I am actively learning and improving step by step.

// My main focus is not just writing working code, but also writing clean and efficient code,
// where repetition is avoided as much as possible.

// I am learning that good programming is not only about logic,
// but also about structuring code in a clean and reusable way.

let count = 0;

function getvalue() {
    return {
        number1: Number(document.getElementById("number-1").value),
        number2: Number(document.getElementById("number-2").value)
    }
}

function showresult(value) {
    document.getElementById("result").innerText = `Result: ${value}`
}

function increase() {
    let { number1, number2 } = getvalue()
    showresult(number1 + number2)
}

function decrease() {
    let { number1, number2 } = getvalue()
    showresult(number1 - number2)
}

function multiply() {
    let { number1, number2 } = getvalue()
    showresult(number1 * number2)
}

function divide() {
    let { number1, number2 } = getvalue()

    let message = document.getElementById("message")

    if (number2 === 0) {
        message.innerText = "You can not divide by 0"
        document.getElementById("result").innerText = ""
    } else {
        showresult(number1 / number2)
        message.innerText = ""
    }
}

function goToPage() {
    window.location.href = "./code.html"
}