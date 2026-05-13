//  I know yai code proffessional nahi beginner hay ku kai code repeat horha or yai aisa nahi kai mainai khod sai kra glti yai mira logic tha mainai beginer ki nazr sai aisai scoha kai input sai value lena har function mai kro same cheez bss  + kijgha - hona chaiyi ya dive ya multipy  tu kiya mai ais ko bhetr kr skhti hoo bhetr mai abhi ka experice share kr rahi kai ap logic lagaye sirf yai nahi kai aisai aisa hoga bhalai ap beginner hay beginner hokr ap yai sochai kai mai logic sahi honai kai sth code clean kaisai likho main cheez hoti hay code repeat nhi hona chaiyai agr ap logic kai sth yai bhi cheez dhyan rkhai agai apkai liyai he asni hogii 
let count = 0;


function increase() {
    let number1 = Number(document.getElementById("number-1").value)
    let number2 = Number(document.getElementById("number-2").value)
    let total = number1 + number2

    document.getElementById("result").innerText = `Result: ${total} `

}

function decrease() {
    let number1 = Number(document.getElementById("number-1").value)
    let number2 = Number(document.getElementById("number-2").value)
    let total = number1 - number2

    document.getElementById("result").innerText = `Result: ${total} `
}

function multiply() {
    let number1 = Number(document.getElementById("number-1").value)
    let number2 = Number(document.getElementById("number-2").value)
    let total = number1 * number2

    document.getElementById("result").innerText = `Result: ${total} `
}


function divide() {
    let number1 = Number(document.getElementById("number-1").value)
    let number2 = Number(document.getElementById("number-2").value)

    let message = document.getElementById("message")

    let result = document.getElementById("result")

    if (number2 == 0) {
        message.innerText = "You can not divide by 0"
        result.innerText = ""
    } else {
        let total = number1 / number2
        result.innerText = `Result: ${total}`
        message.innerText = ""
    }

}