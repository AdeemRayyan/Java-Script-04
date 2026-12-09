                    //user input and conditional statement

//Q1. write a program to take city name as input from user.if user enters karachi welcome the user like this "welcome to city of lights"

var userInput = prompt("Enter the name of your city");

if(userInput == "karachi"){

    alert("Welcome to the city of lights");

}

//Q2. write a program to take gender as a input from user if the user is male give the message "Good morning sir" if user is female then give the message "Good morning Ma'am"

var userGender = prompt("Enter your Gender");

if(userGender == "male"){

    alert("Good Morning Sir");
}

if(userGender == "female"){

    alert("Good Morning Ma'am");
}

//Q3.Road traffic signal input

var signalColor = prompt("Enter The Color Of Loight");

if(signalColor == "red"){

    alert("Must Stop");
}

if(signalColor == "green"){

    alert("Move now");
}

if(signalColor == "yellow"){

    alert("Ready To Move");
}

//Q4. write a program to take input remaining fuel in car(in liters) from users.if the cureent fuel is less than
//0.25liters show the message "Please refill the fuel in your car"

var fuelInput = prompt("How much fuel is in your car? \nEnter in liters");

if(fuelInput == "0.25 liters"){

    alert("Please refill the fuel in your car")
}

else{
    alert("Your fuel is sufficent")
}


//Q5. 


//A.
var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}    

//Alert appears

//B.
var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}  

//Alert does not appear


//C.
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

//Alert does not appear

if (c === 13) {
    alert("condition 2 is true");
}

//Alert does not appear

if (++c < 14) {
    alert("condition 3 is true");
}

//Alert appears


if (c === 14) {
    alert("condition 4 is true");
}

//Alert does not appear

//d.

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals to " + totalCost);
}

//Total cost is equals to 22000

//E.

if (true) {
    alert("True")
}

if (false) {
    alert("false")
}

//true alert appears, false alert does not apperas.

//F.

if("car" < "cat"){
    alert("car is smaller than cat");
}

//alert appears

//Q6.students marksheet

document.write("<h1>Marks Sheet</h1> <br>")
document.write("Total Marks : 300 <br>");
var marks1 = +prompt("Enter your Marks obtained in first subject");
var marks2 = +prompt("Enter your Marks obtained in second subject");
var marks3 = +prompt("Enter your Marks obtained in third subject");

document.write( "Marks Obtained : " + (marks1+marks2+marks3) + "<br>");

var obtainedMarks = marks1+marks2+marks3

var percentage = obtainedMarks/300*100

if(percentage >= 80){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : A-one" + "<br>")
    document.write("Remarks : Excellent" + "<br>")
}

if(percentage >= 70 && percentage < 80){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : A" + "<br>")
    document.write("Remarks : Excellent" + "<br>")
}

if(percentage >= 60 && percentage < 70){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : B" + "<br>")
    document.write("Remarks : You need to improve" + "<br>")
}

if(percentage < 60){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : Fail" + "<br>")
    document.write("Remarks : Sorry" + "<br>")
}

//Q7.Guess game

var secretNumber = 5
var userNumber = +prompt("The Guess Game\nGuess the secret number between 1 to 10");

if(userNumber == 5){
    alert("Bingo! Correct Answer")
}

if(userNumber+1 == secretNumber){
    alert("Close enough to the correct answer")
}

//Q8.Program to check the number given by user is divisible by 3

var userNumber = prompt("Enter Your Number")

if(userNumber == userNumber/3){
    alert("Your number is divisible by 3")
}

//Q9.Program to check whether given number is even or odd

var num_1 = +prompt("Enter your number");

if(num_1%2 == 0){
    alert("Even number")
}

else{
    alert("Odd number")
}

//Q10.write a program that takes temperature as input and show a message

var temperature = +prompt("Enter the temperature");

if(temperature>=40){
    alert("It's too hot outside");
}

if(temperature>=30 && temperature<40){
    alert("The weather today is normal");
}

if(temperature>=20 && temperature<30){
    alert("Today's weather is cool");
}

if(temperature >=10 && temperature<20){
    alert("OMG! Today's weather is cool");
}

//Q11.Calculator

var num$1 = +prompt("Enter your first number");
var num$2 = +prompt("Enter your secnd number");
var operator = prompt("Enter the operator");

if(operator == "+"){
    alert(num$1+num$2)
}

if(operator == "-"){
    alert(num$1-num$2)
}

if(operator == "*"){
    alert(num$1*num$2)
}

if(operator == "/"){
    alert(num$1/num$2)
}

if(operator == "%"){
    alert(num$1%num$2)
}

                 // CHAPTER   12 TO 13

/*1. Write a program that takes a character (number or string) in a variable & checks whether the given input is a number, uppercase letter or lower case letter.
(Hint: ASCII codes: A = 65, Z = 90, a = 97, z = 122).*/

var character = prompt("Enter a character");
var ascii = character.charCodeAt(0);

if(character.length !== 1){
    alert("Please enter only one character")
}

else if(ascii >=65 && ascii<=90){
    alert("it is is an uppercase letter");
}

else if(ascii >=97 && ascii<=122){
    alert("it is a lowercase letter");
}

else if(ascii >=48 && ascii<=57){
    alert("it is a number");
}

else{
    alert("You have enterd invalid data");
}

/*2. "Write a JavaScript program that accepts two integers and displays the larger.
 Also show if the two integers are equal."*/


var int_1 = +prompt("Enter First Integer"); 
var int_2 = +prompt("Enter second Integer");

if(int_1 === int_2){
    alert("Both Integers are equal");
}

else if (int_1 > int_2){
    alert("First integer is larger than second integer");
}

else if (int_2 > int_1){
    alert("second integer is larger than first integer");
}

else{
    alert("invalid data")
}

//Q3. "Write a program that takes input a number from user and state whether the number is positive, negative or zero."

var num = +prompt("Enter the number")

if(num > 0){
    alert("positive")
}

else if (num < 0){
    alert("Negative")
}

else if(num === 0){
    alert("zero");
}

else{
    alert("invalid data")
}

/*Q4. Write a program that takes a character (i.e. string of length 1) 
and returns true if it is a vowel, false otherwise*/

var character_1 = prompt("Enter a character")
character_1 = character_1.toLowerCase()

if(character_1.length !== 1){
    alert("Please enter only one character")
}

else if(character_1 === "a" || character_1 ==="e" || character_1 ==="i" || character_1 =="o"
    || character_1 === "u" ){
   alert("true")
}

else{
   alert("false")
}

/*Write a program that:

a. Store correct password in a JS variable.
b. Asks user to enter his/her password.
c. Validate the two passwords:

i. Check if user has entered password. If not, then give message "Please enter your password".
ii. Check if both passwords are same. If they are same, show message "Correct!
The password you entered matches the original password". Show "Incorrect password" otherwise.*/

var correctPassword = "12345";
var userPassword = prompt("Enter your password");

if(userPassword === "" || userPassword === null){
    alert("Please enter your password")
}

else if(userPassword === correctPassword){
    alert("Correct! The password you entered matches the original password");
}

else{
    alert("Incorrect Password");
}

//Q6. This if/else statement does not work. Try to fix it:

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}

else{
    greeting = "Good evening";
}

console.log(greeting);

/*Q7. Write a program that takes time as input from the user in 24-hour clock format, like 1900 = 7 PM.
 Implement the following cases using if, else and else if statements.*/

var userTimeInput = +prompt("Enter time in 24-hour format");

if (userTimeInput >= 0 && userTimeInput < 1200) {
    alert("Good Morning");
}

else if (userTimeInput >= 1200 && userTimeInput < 1700) {
    alert("Good Afternoon");
}

else if (userTimeInput >= 1700 && userTimeInput < 2100) {
    alert("Good Evening");
}

else if (userTimeInput >= 2100 && userTimeInput <= 2359) {
    alert("Good Night");
}

else{
    alert("Inavlid data")
}