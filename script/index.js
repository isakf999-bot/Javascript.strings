
let userPrice = prompt("$49.99");

let price2 = userPrice.replace("$", "");

let price3 = parseFloat(price2);

let price4 = price3 * 0.9;

console.log("Your new price is $" + price4);