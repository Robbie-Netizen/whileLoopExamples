let gasTank = 15; //Gas in the tank
let milesDriven = 0; //How many miles you've driven
while (gasTank != 0) {
    milesDriven = milesDriven + 15;
    gasTank--;
}
console.log("Gas in the tank: " + gasTank); //Records gas in the tank
console.log("You have driven " + milesDriven + " miles"); //Records total miles driven

let bankBalance = 0;
let depositsAdded = 0;
while (depositsAdded <= 5) {
    depositsAdded++;
    bankBalance = bankBalance + 600;
}
console.log("You now have $" + bankBalance + " via " + depositsAdded + " deposits.")