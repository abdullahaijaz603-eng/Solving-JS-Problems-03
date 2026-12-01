//  01
var number = +prompt("Enter a nuber to check it is a positive or negative or zero");
if(number > 0){
    console.log(number+"is positive number!")
}else if (number < 0){
    console.log(number +"is Negative number !")
}else{
    console.log("Zero")
}

//  02
var evenOdd = +prompt("Enter a number to check its even or odd !");
if(evenOdd % 2 === 0){
    console.log(evenOdd +" :is an even number.")
}else {
    console.log(evenOdd  +" :  is an odd number.")
};

//  03
var userAge = +prompt("Enter your Age !");
if(userAge >= 18){
    alert("You are Eligible to vote !")
}else if(userAge < 18 ){
    alert("You are not Eligible to vote !")
}else {
    alert("Enter your correct Age !")
}

//  04
var num1 = +prompt("Enter num 01 !");
var num2 = +prompt("Enter nmu 02 !");
var num3 = +prompt("Enter num 03 ! ");

if (num1 >= num2 && num1 >= num3) {
    console.log("Maximum:", num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("Maximum:", num2);
} else {
    console.log("Maximum:", num3);
}

//  05
var userName = prompt("Enter your Name to login !");
var password = prompt("Enter your password to login !");

var userLoginName = "admin"
var loginPassword = "admin1234"

if(userName === userLoginName && password === loginPassword ){
    alert("Login sucessfull, Welcome :" +" "+ userName)
}else if (userName !== userLoginName || password === loginPassword){
    alert("Incorrect User Name !")
}else if (userName === userLoginName || password !== loginPassword){
    alert("Incorrect Password !")
}else{
    alert("Enter userName and Password to login !")
}

//  06
var shoppingAmount = +prompt("Enter your total shopping Amount !");
var discount ;
if(shoppingAmount< 0 ){
    alert("Invalid Amount !")
}else if(shoppingAmount >= 10000){
    discount = 20;
}else if (shoppingAmount >= 5000){
    discount = 10 ;
}else if(shoppingAmount >= 2000){
    discount = 5 ;
}
var discountAmount = shoppingAmount*discount/100 ;
var finalAmount = shoppingAmount - discountAmount;

if (shoppingAmount >= 0) {
    console.log("Original Amount: Rs.", shoppingAmount);
    console.log("Discount:", discount + "%");
    console.log("Discount Amount: Rs.", discountAmount);
    console.log("Final Amount: Rs.", finalAmount);
}

//  07
var year  =+prompt("Enter the current year to check it is leap year or not !");

if (year % 400 === 0 ){
    alert("Leap year")
}else if(year % 100 === 0 ){
    alert("Not a Leap year")
}else if (year % 4 === 0){
    alert("Leap year")
} else {
    alert("Not a Leap Year");
}

//  08
var employAge = +prompt("Enter your Age !");
var employExperience = +prompt("Enter your Experience (Numbers only !)");
var employKnowledge = prompt("Enter your Knowledge !","Yes or No ").toLocaleLowerCase();

if (employAge < 18){
    alert("Sorry! You do not meet the requirements.")
}else if(employAge >= 18 && employExperience >= 1 && employKnowledge === "yes"){
    alert("Congratulations! You are eligible to apply.")
}else {
    alert("Sorry! You do not meet the requirements.");
}

//  09
var pin = 12345 ;
var totalAmount = 200000 ;
var password = +prompt("Enter your PIN !");
if(password === pin){
  var withdrawAmmount = +prompt("Enter your Amount to withdraw !")

// condition which check errors !
  if (withdrawAmmount <= 0) {
        alert("Please enter a valid amount!");
    } else if (withdrawAmmount > totalAmount) {
        alert("Insufficient account balance!");
    } else if (withdrawAmmount % 500 !== 0 ){
    alert("Your amount should be multiply by 500") }

// condition which calculates and return total amount remaining !
else
    console.log("Withdrawl sucessfull !")
    console.log("Amount withdraw :", withdrawAmmount)
    console.log("Remaining account balance :", totalAmount -withdrawAmmount)
}

else{
    alert("Invalid PIN Entered !");
}



//  10
var unitsConsumed = +prompt("Enter your unit's of consumptions !");
var retePerUnit ;
var serviceCharges = 150 ;
if (unitsConsumed < 0 || isNaN(unitsConsumed)) {
    alert("Please enter valid units!");
}else{

if(unitsConsumed <= 100){
    retePerUnit = 10 ;
}else if(unitsConsumed <=200){
    retePerUnit = 15 ;
}else if(unitsConsumed <= 300){
    retePerUnit = 20 ;
}else if(unitsConsumed > 300){
    retePerUnit = 25;
}

var electricityCharges = unitsConsumed * retePerUnit ;
var tax = electricityCharges * 5 / 100;
var totalBill = electricityCharges + tax + serviceCharges ;

    console.log("Units Consumed:", unitsConsumed);
    console.log("Rate Per Unit: Rs.", retePerUnit);
    console.log("Electricity Charges: Rs.", electricityCharges);
    console.log("Service Charges: Rs.", serviceCharges);
    console.log("Tax (5%): Rs.", tax);
    console.log("Total Payable Bill: Rs.", totalBill);

}


//  11
var marks01 = +prompt("Enter your marks in English !");
var marks02 = +prompt("Enter your marks in Urdu !");
var marks03 = +prompt("Enter your marks in Math !");
var marks04 = +prompt("Enter your marks in Biology !");
var marks05 = +prompt("Enter your marks in Physics !");

if (
    marks01 < 0 || marks01 > 100 || isNaN(marks01) ||
    marks02 < 0 || marks02 > 100 || isNaN(marks02) ||
    marks03 < 0 || marks03 > 100 ||isNaN(marks03) ||
    marks04 < 0 || marks04 > 100 ||isNaN(marks04) ||
    marks05 < 0 || marks05 > 100 || isNaN(marks05)
){
    alert("Invalid marks !")
}

else{
var totalMarks = 500;
var ObtainedMarks = marks01 + marks02 +marks03 +marks04 +marks05 ;
var percentaage =  ObtainedMarks / totalMarks*100 ;
var grade ;

if(percentaage >= 80){
    grade = "A"
}else if (percentaage >= 70){
    grade = "B"
}else if(percentaage >= 60){
    grade = "C"
}else if (percentaage >= 50){
    grade = "D"
}else {
        grade = "Fail";
    }
}

console.log("Total Marks :" , totalMarks);
console.log("Obtained Marks :" , ObtainedMarks);
console.log("Percentage :" , percentaage + "%");
console.log("Grade :" , grade);

// 12
var trafficColor = prompt("Enter the traffic light color (Red, Yellow, Green):").toLowerCase();

if (trafficColor === "red"){
    alert("Stop !")
}else if (trafficColor === "yellow"){
    alert("get Ready !")
}else if (trafficColor === "green"){
    alert("Go !")
}else {
    alert("Invalid traffic light color. Please enter Red, Yellow, or Green.");
}

//   13
var customerAge = +prompt("Enter your Age !");
var dayName = prompt("Enter the day like (Weekday or weekend) !").toLowerCase();

if (customerAge  < 0 || isNaN(customerAge)) {
    alert("Please enter a valid age!");
}else{
    if(customerAge < 5 && dayName === "weekday"){
        alert("Free Entry");
    }else if (customerAge >= 5 && customerAge <= 12 && dayName === "weekday"){
        alert("Entry Fee: 200");
    } else if (customerAge > 13 && customerAge <= 60 && dayName === "weekday"){
        alert("Entry Fee: 700");
    }else if (customerAge > 60 && dayName === "weekday"){
        alert("Entry Fee: 300");
    }else if (customerAge < 5 && dayName === "weekend"){
        alert("Free Entry");
    }else  if (customerAge >= 5 && customerAge <= 12 && dayName === "weekend"){
        alert("Entry Fee: 500 , (100 surcharge applied for weekend).");
    }else if (customerAge > 12 && customerAge <= 60 && dayName === "weekend"){
        alert("Entry Fee: 800 , (100 surcharge applied for weekend).");
    }else if (customerAge > 60 && dayName === "weekend"){
        alert("Entry Fee: 400 , (100 surcharge applied for weekend).");
    }
}

//  14
var basicSalary = +prompt("Enter your Salary !");
var yearOfService = +prompt("Enter your Years of Service !");
var payTax ;

if (basicSalary < 0 || yearOfService < 0 || isNaN(basicSalary) || isNaN(yearOfService)) {
    alert("Please enter valid salary and years of service!");
} else {
    var bonus;
    var tax;

if(yearOfService < 1){
    bonus = 0 ;
}else if (yearOfService <= 3){
    bonus = basicSalary * 5 / 100;
}else if (yearOfService <= 5){
    bonus = basicSalary * 10 / 100;
}else{
    bonus = basicSalary * 15 / 100;
}

// tac deduction based on salary
if (basicSalary >= 100000) {
    tax = basicSalary * 5 / 100;
} else {
    tax = basicSalary * 2 / 100;
}

var finalSalary = basicSalary + bonus - tax;

console.log("Basic Salary: Rs.", basicSalary);
console.log("Years of Service:", yearOfService);
console.log("Bonus: Rs.", bonus);
console.log("Tax: Rs.", tax);
console.log("Final Salary: Rs.", finalSalary);
  
}
