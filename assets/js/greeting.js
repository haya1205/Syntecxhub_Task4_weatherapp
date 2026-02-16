var greetingTime = new Date().getHours();
var greeting = "";
if (greetingTime > 5 && greetingTime <= 10) {
    greeting = "Good Morning Sir";
} 
else if (greetingTime > 10 && greetingTime <= 13) {
    greeting = "Good Noon Sir";
} 
else if (greetingTime > 13 && greetingTime <= 18) {
    greeting = "Good Afternoon Sir";
} 
else {
    greeting = "Good Evening Sir";
}
document.getElementById("userGreeting").innerHTML = greeting;